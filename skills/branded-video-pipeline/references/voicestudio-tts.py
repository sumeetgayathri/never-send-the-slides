#!/usr/bin/env python3
"""Generate a per-line voiceover with a local VoiceStudio app, writing WAVs to disk.

Talks to VoiceStudio's MCP endpoint over HTTP, so it works whether or not the
VoiceStudio MCP tools are loaded in the session, and the audio never passes
through the agent's context. Standard library only.

  voicestudio-tts.py check [--launch]          exit 0 ready, 2 not installed, 3 installed but not running
  voicestudio-tts.py voices                    saved voices and preset personalities, as JSON
  voicestudio-tts.py design --instruct "middle-aged, moderate pitch, british accent" --name "Narrator"
                                               design a voice once and lock it as a profile; prints its profile_id
  voicestudio-tts.py lines --in lines.json --out audio/vo --profile <id> [--speed 1.0] [--steps 32]
                                               lines.json is [{"id": "s01-l1", "text": "..."}, ...];
                                               writes <out>/<id>.wav and <out>/manifest.json with durations

Set VOICESTUDIO_URL to reach a backend that isn't on http://127.0.0.1:3900.
"""
import argparse, base64, json, os, shutil, subprocess, sys, time, urllib.error, urllib.request

BASE = os.environ.get("VOICESTUDIO_URL", "http://127.0.0.1:3900").rstrip("/")
MCP = BASE + "/mcp/"
HEADERS = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream",
           "X-OmniVoice-Client-Id": "claude-code"}
DESIGN_TEXT = ("Here's a short sample so we can lock in this voice. It should sound natural, "
               "clear and warm, at an easy conversational pace, the way a good narrator reads a story.")


class Client:
    def __init__(self):
        self.sid, self.n = None, 0
        self._rpc("initialize", {"protocolVersion": "2025-06-18", "capabilities": {},
                                 "clientInfo": {"name": "branded-video-pipeline", "version": "1"}})
        self._rpc("notifications/initialized", notify=True)

    def _rpc(self, method, params=None, notify=False, timeout=60):
        body = {"jsonrpc": "2.0", "method": method}
        if params is not None:
            body["params"] = params
        if not notify:
            self.n += 1
            body["id"] = self.n
        h = dict(HEADERS)
        if self.sid:
            h["Mcp-Session-Id"] = self.sid
        req = urllib.request.Request(MCP, json.dumps(body).encode(), h)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            self.sid = r.headers.get("Mcp-Session-Id") or self.sid
            raw = r.read().decode()
        if notify or not raw.strip():
            return None
        if raw.lstrip().startswith("{"):
            msg = json.loads(raw)
        else:
            msgs = [json.loads(l[5:]) for l in raw.splitlines() if l.startswith("data:")]
            msg = [m for m in msgs if m.get("id") == self.n][-1]
        if "error" in msg:
            raise RuntimeError(msg["error"])
        return msg["result"]

    def tool(self, tool_name, timeout=60, **args):
        res = self._rpc("tools/call", {"name": tool_name, "arguments": args}, timeout=timeout)
        text = next((c["text"] for c in res.get("content", []) if c.get("type") == "text"), "")
        if res.get("isError"):
            raise RuntimeError(f"{tool_name}: {text[:500]}")
        try:
            return json.loads(text)
        except ValueError:
            import ast  # some tools return a Python-literal string
            return ast.literal_eval(text)


def speak(c, text, out_path, **kw):
    d = c.tool("generate_speech", timeout=1900, text=text, **{k: v for k, v in kw.items() if v is not None})
    b64 = d.pop("wav_base64", None)
    if b64:
        with open(out_path, "wb") as f:
            f.write(base64.b64decode(b64))
    elif d.get("output_path"):  # files mode on the backend
        shutil.copyfile(d["output_path"], out_path)
    elif d.get("audio_url"):
        urllib.request.urlretrieve(BASE + d["audio_url"], out_path)
    else:
        raise RuntimeError(f"generate_speech returned no audio: {d}")
    return d


def installed():
    return sys.platform == "darwin" and any(os.path.isdir(p) for p in
        ("/Applications/VoiceStudio.app", os.path.expanduser("~/Applications/VoiceStudio.app")))


def health():
    try:
        return Client().tool("check_health")
    except (urllib.error.URLError, ConnectionError, OSError):
        return None


def cmd_check(a):
    h = health()
    if not h and a.launch and installed():
        subprocess.run(["open", "-a", "VoiceStudio"], check=False)
        for _ in range(36):  # the backend usually answers within 10-20 s
            time.sleep(5)
            h = health()
            if h:
                break
    if h and h.get("status") == "ok":
        print(json.dumps({"ready": True, **h}))
        return 0
    print(json.dumps({"ready": False, "installed": installed(), "health": h}))
    return 3 if installed() else 2


def cmd_voices(a):
    c = Client()
    voices = [{k: v.get(k) for k in ("id", "name", "description", "language", "kind", "is_demo")}
              for v in c.tool("list_voices")]
    print(json.dumps({"voices": voices, "personalities": c.tool("list_personalities")}, indent=1))


def cmd_design(a):
    c = Client()
    os.makedirs(a.ref_dir, exist_ok=True)
    ref = os.path.join(a.ref_dir, "voice-reference.wav")
    speak(c, DESIGN_TEXT, ref, instruct=a.instruct, language=a.language, steps=32)
    with open(ref, "rb") as f:
        b64 = base64.b64encode(f.read()).decode()
    p = c.tool("clone_voice", timeout=600, name=a.name, ref_audio_base64=b64, ref_text=DESIGN_TEXT,
               language=a.language)
    pid = p.get("profile_id") or p.get("id")
    print(json.dumps({"profile_id": pid, "name": a.name, "instruct": a.instruct, "reference": ref}))


def cmd_lines(a):
    with open(a.infile) as f:
        lines = json.load(f)
    os.makedirs(a.out, exist_ok=True)
    c, manifest = Client(), []
    for ln in lines:
        path = os.path.join(a.out, f"{ln['id']}.wav")
        d = speak(c, ln["text"], path, profile_id=a.profile, language=a.language,
                  speed=a.speed, steps=a.steps, instruct=ln.get("instruct"))
        manifest.append({"id": ln["id"], "file": path, "text": ln["text"],
                         "duration_s": d.get("audio_duration_s"), "generation_s": d.get("generation_time_s")})
        print(f"{ln['id']}: {d.get('audio_duration_s')} s", file=sys.stderr)
    meta = {"engine": "VoiceStudio", "profile_id": a.profile, "speed": a.speed, "steps": a.steps,
            "lines": manifest}
    with open(os.path.join(a.out, "manifest.json"), "w") as f:
        json.dump(meta, f, indent=1)
    print(json.dumps({"lines": len(manifest), "total_s": round(sum(m["duration_s"] or 0 for m in manifest), 2),
                      "manifest": os.path.join(a.out, "manifest.json")}))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("check"); s.add_argument("--launch", action="store_true"); s.set_defaults(f=cmd_check)
    s = sub.add_parser("voices"); s.set_defaults(f=cmd_voices)
    s = sub.add_parser("design")
    s.add_argument("--instruct", required=True); s.add_argument("--name", required=True)
    s.add_argument("--language", default="English"); s.add_argument("--ref-dir", default="audio/vo")
    s.set_defaults(f=cmd_design)
    s = sub.add_parser("lines")
    s.add_argument("--in", dest="infile", required=True); s.add_argument("--out", required=True)
    s.add_argument("--profile"); s.add_argument("--language", default="English")
    s.add_argument("--speed", type=float, default=1.0); s.add_argument("--steps", type=int, default=32)
    s.set_defaults(f=cmd_lines)
    a = ap.parse_args()
    try:
        sys.exit(a.f(a) or 0)
    except (urllib.error.URLError, ConnectionError) as e:
        print(json.dumps({"ready": False, "error": f"VoiceStudio not reachable at {BASE}: {e}"}))
        sys.exit(3 if installed() else 2)


if __name__ == "__main__":
    main()
