#!/usr/bin/env python3
"""Estimate what a video build cost, from Claude Code's own session transcripts.

    python3 cost-report.py                 # the latest session in the current folder's project
    python3 cost-report.py <session.jsonl> # a specific session

It reads the main transcript and every subagent transcript beside it, and prints one row per
agent (model, calls, context, estimated cost) and the split between cache reads, cache writes
and output. Prices are list prices per million tokens, as of Nov 2026; update PRICES when they
change. Cache writes are priced at 1.25x input (the 5-minute rate), so a session on the 1-hour
cache costs somewhat more than shown. Treat the totals as estimates, not a bill.

It also splits the spend by pass: build, fixes from agent review and QA, fixes from the user's
review, review and QA themselves, setup and audio, and the main session. The split reads each
subagent's description, so name every spawn by its pass: "Build: ...", "Fix (agent review): ...",
"Fix (your review): ..." (references/fixes.md section 2).
"""
import collections, glob, json, os, re, sys

# family: (input, output, cache read, cache write)
PRICES = {"fable": (10, 50, 0.25, 12.5), "opus": (4, 20, 0.20, 5), "sonnet": (2, 10, 0.20, 2.5),
          "haiku": (0.10, 0.50, 0.01, 0.125)}


def family(model):
    model = (model or "").lower()
    return next((f for f in PRICES if f in model), None)


def latest_session():
    # Claude Code names the project folder by replacing every non-alphanumeric character with "-"
    proj = os.path.expanduser("~/.claude/projects/" + re.sub(r"[^A-Za-z0-9]", "-", os.getcwd()))
    files = sorted(glob.glob(proj + "/*.jsonl"), key=os.path.getmtime)
    if not files:
        sys.exit(f"No transcripts found in {proj}. Pass a session .jsonl path instead.")
    return files[-1]


def read(path):
    """Usage per model for one transcript, counting each API message once."""
    seen, per = set(), collections.defaultdict(collections.Counter)
    first = None
    for line in open(path, errors="ignore"):
        try:
            d = json.loads(line)
        except ValueError:
            continue
        if first is None and d.get("type") == "user":
            content = (d.get("message") or {}).get("content")
            first = content if isinstance(content, str) else ""
        m = d.get("message") or {}
        u = m.get("usage")
        if d.get("type") != "assistant" or not u or m.get("id") in seen:
            continue
        seen.add(m.get("id"))
        fam = family(m.get("model"))
        if not fam:
            continue
        c = per[fam]
        c["calls"] += 1
        for k in ("input_tokens", "output_tokens", "cache_read_input_tokens", "cache_creation_input_tokens"):
            c[k] += u.get(k, 0)
    return per, (first or "").strip().splitlines()[0][:60] if first else ""


PASSES = ["Setup and audio", "Build", "Review and QA", "Fixes from agent review", "Fixes from the user's review", "Main session"]


def meta(path):
    try:
        return json.load(open(path[:-6] + ".meta.json"))
    except (OSError, ValueError):
        return {}


def classify(info, brief):
    """Which pass a subagent belongs to, from its agent type and description (brief as a fallback)."""
    kind, text = info.get("agentType", ""), (info.get("description") or brief or "").lower()
    if kind in ("bvp-reviewer", "bvp-qa-runner"):
        return "Review and QA"
    if kind in ("bvp-vo-producer", "bvp-music-scout", "bvp-researcher", "bvp-sound-designer"):
        return "Setup and audio"
    if re.search(r"\b(fix|fixes|trim|repair|retime|re-time|round [2-9])\b", text):
        if re.search(r"agent review|review round|fix cards|qa|reviewer", text) and not re.search(r"your review|user|round 3", text):
            return "Fixes from agent review"
        return "Fixes from the user's review"
    return "Build"


def cost(fam, c):
    p = PRICES[fam]
    parts = {"read": c["cache_read_input_tokens"] * p[2], "write": c["cache_creation_input_tokens"] * p[3],
             "output": c["output_tokens"] * p[1], "input": c["input_tokens"] * p[0]}
    return {k: v / 1e6 for k, v in parts.items()}


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else latest_session()
    sid = os.path.basename(path)[:-6]
    subs = sorted(glob.glob(os.path.join(os.path.dirname(path), sid, "subagents", "*.jsonl")))
    totals, rows, passes = collections.Counter(), [], collections.Counter()
    for who, f in [("main", path)] + [(f"agent {i + 1}", s) for i, s in enumerate(subs)]:
        per, label = read(f)
        bucket = "Main session" if who == "main" else classify(meta(f), label)
        for fam, c in per.items():
            parts = cost(fam, c)
            totals.update(parts)
            passes[bucket] += sum(parts.values())
            ctx = (c["cache_read_input_tokens"] + c["cache_creation_input_tokens"] + c["input_tokens"]) / c["calls"]
            rows.append((who, fam, c["calls"], ctx, sum(parts.values()), label if who != "main" else ""))
    print(f"Session {sid}: {len(subs)} subagents\n")
    print(f"{'who':<10} {'model':<7} {'calls':>6} {'avg ctx':>8} {'est $':>8}  first line of brief")
    for who, fam, calls, ctx, usd, label in rows:
        print(f"{who:<10} {fam:<7} {calls:>6} {ctx / 1000:>7.0f}k {usd:>8.2f}  {label}")
    total = sum(totals.values())
    if total:
        split = ", ".join(f"{k} {v / total:.0%}" for k, v in totals.most_common())
        print(f"\nEstimated total ${total:.2f} ({split})")
        print("\nBy pass:")
        for name in PASSES:
            if passes[name]:
                print(f"  {name:<30} ${passes[name]:>7.2f}  {passes[name] / total:>4.0%}")
        build, fixes = passes["Build"], passes["Fixes from agent review"] + passes["Fixes from the user's review"]
        if build and fixes > build:
            print(f"\nFixes cost {fixes / build:.1f}x the build. See references/fixes.md.")


if __name__ == "__main__":
    main()
