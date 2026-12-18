#!/usr/bin/env python3
"""Check, and optionally install, the fonts a zen-deck theme needs.

PowerPoint picks a face by family name plus a bold flag, and on macOS it
cannot reliably use variable fonts: text set in one can silently fall back to
Calibri, even at the default weight. So each weight the theme uses
must exist as a static face named the way zen.js asks for it:

  400 -> family "<Family>", Regular       700 -> family "<Family>", Bold
  any other weight -> family "<Family> <WeightName>", Regular
  (e.g. 600 -> "Work Sans SemiBold"), unless the theme's `faces` names it

Usage:
  fonts.py <theme.json>                 report what is installed and missing
  fonts.py <theme.json> --install       create static instances from installed
                                        variable fonts, downloading the family
                                        from Google Fonts when it is not
                                        installed at all
Needs fontTools for --install (pip3 install fonttools).
"""
import json
import os
import platform
import re
import sys
import tempfile
import urllib.request

WEIGHT_NAMES = {100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium",
                600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black"}
HOME = os.path.expanduser("~")
FONT_DIRS = [
    f"{HOME}/Library/Fonts", "/Library/Fonts", "/System/Library/Fonts", "/System/Library/Fonts/Supplemental",
    "/Applications/Microsoft PowerPoint.app/Contents/Resources/DFonts",
    f"{HOME}/.local/share/fonts", f"{HOME}/.fonts", "/usr/share/fonts", "/usr/local/share/fonts",
    os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts"),
    os.path.join(os.environ.get("LOCALAPPDATA", ""), "Microsoft/Windows/Fonts"),
]
DEFAULT_THEME = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../themes/default.json")


def install_dir():
    if platform.system() == "Darwin":
        return f"{HOME}/Library/Fonts"
    if platform.system() == "Linux":
        return f"{HOME}/.local/share/fonts"
    return None


def load_theme(p):
    with open(DEFAULT_THEME) as f:
        d = json.load(f)
    with open(p) as f:
        t = json.load(f)
    fonts = t.get("fonts", {})
    head = {**d["fonts"]["heading"], **fonts.get("heading", {})}
    body = {**d["fonts"]["body"], **fonts.get("body", {})}
    return head, body


def face_for(font, weight):
    """(face family, bold) exactly as zen.js computes it."""
    w = int(weight)
    faces = font.get("faces") or {}
    if str(w) in faces:
        return faces[str(w)], False
    if w == 400:
        return font["family"], False
    if w == 700:
        return font["family"], True
    return f"{font['family']} {WEIGHT_NAMES.get(w, w)}", False


def needed(head, body):
    out = [("heading", head, int(head.get("weight", 700)))]
    for w in body.get("weights", [400, 700]):
        out.append(("body", body, int(w)))
    seen, uniq = set(), []
    for role, font, w in out:
        if (font["family"], w) not in seen:
            seen.add((font["family"], w))
            uniq.append((role, font, w))
    return uniq


def index_fonts():
    """List installed faces: names, weight class, italic flag and wght axis."""
    try:
        from fontTools.ttLib import TTFont, TTCollection
    except ImportError:
        return None
    faces = []
    for d in FONT_DIRS:
        if not d or not os.path.isdir(d):
            continue
        for root, _, files in os.walk(d):
            for fn in files:
                if not re.search(r"\.(ttf|otf|ttc)$", fn, re.I):
                    continue
                p = os.path.join(root, fn)
                try:
                    fonts = TTCollection(p).fonts if fn.lower().endswith(".ttc") else [TTFont(p, lazy=True)]
                except Exception:
                    continue
                for f in fonts:
                    try:
                        n = f["name"]
                        get = lambda i: str(n.getDebugName(i) or "")
                        axes = {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in f["fvar"].axes} if "fvar" in f else {}
                        os2 = f["OS/2"] if "OS/2" in f else None
                        faces.append({
                            "file": p, "family": get(1), "sub": get(2), "full": get(4), "ps": get(6),
                            "tfamily": get(16) or get(1), "weight": os2.usWeightClass if os2 else 400,
                            "italic": bool(os2 and os2.fsSelection & 1) or "italic" in get(2).lower(), "axes": axes,
                        })
                    except Exception:
                        continue
    return faces


def status(faces, font, w):
    """('ok', file) | ('variable', file) | ('missing', None)"""
    fam, bold = face_for(font, w)
    want_sub = "bold" if bold else "regular"
    for f in faces:
        if f["axes"] or f["italic"]:
            continue
        if f["family"].lower() == fam.lower() and f["sub"].lower() == want_sub:
            return "ok", f["file"]
        if f["full"].lower() == fam.lower():
            return "ok", f["file"]
    for f in faces:
        if f["italic"] or "wght" not in f["axes"]:
            continue
        if f["tfamily"].lower() == font["family"].lower() or f["family"].lower() == font["family"].lower():
            lo, default, hi = f["axes"]["wght"]
            if lo <= w <= hi:
                # Even the default instance is unreliable: PowerPoint renders
                # some variable fonts (Inter, for one) in Calibri at every weight
                return "variable", f["file"]
    return "missing", None


def google_download(family, dest):
    """Fetch a family's upright file from github.com/google/fonts; returns a path or None."""
    slug = re.sub(r"[^a-z0-9]", "", family.lower())
    for lic in ("ofl", "apache", "ufl"):
        url = f"https://api.github.com/repos/google/fonts/contents/{lic}/{slug}"
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "zen-deck"}), timeout=30) as r:
                items = json.load(r)
        except Exception:
            continue
        files = [i for i in items if i["name"].endswith(".ttf") and "italic" not in i["name"].lower()]
        files.sort(key=lambda i: ("[" not in i["name"], i["name"]))  # variable first
        if not files:
            continue
        out = os.path.join(dest, files[0]["name"])
        urllib.request.urlretrieve(files[0]["download_url"], out)
        return out
    return None


def make_instance(src, font, w, out_dir):
    """Static instance of a variable font at weight w, named the way zen.js asks for it."""
    from fontTools.ttLib import TTFont
    from fontTools.varLib import instancer
    fam, bold = face_for(font, w)
    f = TTFont(src)
    pins = {a.axisTag: (w if a.axisTag == "wght" else a.defaultValue) for a in f["fvar"].axes}
    f = instancer.instantiateVariableFont(f, pins)
    ps_fam = re.sub(r"[^A-Za-z0-9]", "", font["family"])
    wname = WEIGHT_NAMES.get(w, str(w))
    ribbi = w in (400, 700)
    sub = "Bold" if bold else "Regular"
    names = {1: fam, 2: sub, 4: f"{fam} Bold" if bold else fam, 6: f"{ps_fam}-{wname}"}
    name = f["name"]
    for r in list(name.names):
        if r.nameID in (16, 17, 21, 22, 25):
            name.removeNames(nameID=r.nameID)
    for nid, val in names.items():
        name.setName(val, nid, 3, 1, 0x409)
        name.setName(val, nid, 1, 0, 0)
    if not ribbi:
        name.setName(font["family"], 16, 3, 1, 0x409)
        name.setName(wname, 17, 3, 1, 0x409)
    os2 = f["OS/2"]
    os2.usWeightClass = w
    if bold:
        os2.fsSelection = (os2.fsSelection | 0x20) & ~0x40 & ~0x01
        f["head"].macStyle = (f["head"].macStyle | 0x01) & ~0x02
    else:
        os2.fsSelection = (os2.fsSelection | 0x40) & ~0x20 & ~0x01
        f["head"].macStyle = f["head"].macStyle & ~0x03
    out = os.path.join(out_dir, f"{ps_fam}-{wname}.ttf")
    f.save(out)
    return out


def main():
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        return
    theme = sys.argv[1]
    install = "--install" in sys.argv
    head, body = load_theme(theme)
    faces = index_fonts()
    if faces is None:
        print("WARNING: fontTools is not installed, so fonts cannot be checked. Run: pip3 install fonttools")
        sys.exit(0)
    problems = 0
    installed = []
    for role, font, w in needed(head, body):
        fam, bold = face_for(font, w)
        label = f"{role:7} {font['family']} {w} -> \"{fam}\"{' bold' if bold else ''}"
        st, where = status(faces, font, w)
        if st == "ok":
            print(f"ok       {label}  [{os.path.basename(where)}]")
            continue
        dest = install_dir()
        if not install or not dest:
            problems += 1
            if st == "variable":
                print(f"VARIABLE {label}: only a variable font is installed; PowerPoint will fall back to another font. "
                      f"Re-run with --install to create a static instance.")
            else:
                print(f"MISSING  {label}: not installed. Re-run with --install to fetch it from Google Fonts "
                      f"(if it is a Google font), or install the {font['family']} files by hand.")
            continue
        src = where
        if st == "missing":
            tmp = tempfile.mkdtemp()
            src = google_download(font["family"], tmp)
            if not src:
                problems += 1
                print(f"MISSING  {label}: not installed and not found on Google Fonts. Install it by hand, "
                      f"or pick another font in the theme.")
                continue
            from fontTools.ttLib import TTFont
            if "fvar" not in TTFont(src, lazy=True):
                # Static Google font: install the file as is if it is the face we need
                out = os.path.join(dest, os.path.basename(src))
                if not os.path.exists(out):
                    os.replace(src, out)
                faces = index_fonts()
                st2, _ = status(faces, font, w)
                if st2 == "ok":
                    print(f"INSTALLED {label}  [{os.path.basename(out)}]")
                    installed.append(out)
                else:
                    problems += 1
                    print(f"MISSING  {label}: downloaded {os.path.basename(out)}, but it is not this weight. "
                          f"Install the {WEIGHT_NAMES.get(w, w)} file by hand.")
                continue
        try:
            out = make_instance(src, font, w, dest)
            installed.append(out)
            print(f"INSTALLED {label}  [static instance {os.path.basename(out)}]")
        except Exception as e:
            problems += 1
            print(f"FAILED   {label}: {e}")
    if installed:
        print(f"Installed {len(installed)} font file(s) in {install_dir()}. Restart PowerPoint (and Keynote) to pick them up.")
    if problems:
        print(f"WARNING: {problems} face(s) unavailable. Slides will render in a fallback font until they are installed. "
              f"Anyone presenting the deck needs the fonts too, or embedded fonts (PowerPoint > Preferences > Save > Embed fonts).")


if __name__ == "__main__":
    main()
