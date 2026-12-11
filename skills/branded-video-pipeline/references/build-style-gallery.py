#!/usr/bin/env python3
"""Rebuild ../guide.html (the user guide and the style gallery, as two tabs) and style-index.md
from motion-styles.md and guide-template.html. Run after editing either:
python3 references/build-style-gallery.py
"""
import html, json, pathlib, re

HERE = pathlib.Path(__file__).parent
SECTIONS = ("Editorial and explainer", "Brand and product", "Design-led and cinematic")
CHOOSER = "Recommending a style from the content"

entry_re = re.compile(r"^\s*- \*\*(.+?):\*\*\s*(.*)$")
preview_re = re.compile(r"Preview: `([^`]+)`")
example_re = re.compile(r"Example: (.*?)(?: · Spec:| · Use for:| · Likely cost:|$)")
uses_re = re.compile(r"Use for: (.*?) · Likely cost:")
cost_re = re.compile(r"Likely cost: ([A-Za-z ]+?)\s*$")
spec_re = re.compile(r"Spec: `([^`]+)`")
best_re = re.compile(r"Best for (.+?)\.(?:\s|$)")
TIERS = ("Lowest", "Low to medium", "Medium", "High", "Highest")
USES = ("Explainers", "Technical", "Product demos", "To camera", "Data", "Culture and stories", "Launches and openers")
link_re = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")


def first_sentence(text):
    text = re.sub(r"\*\*Full build spec.*", "", text)
    text = re.sub(r"[*`]", "", text)
    m = re.match(r"(.+?[.!?])(\s|$)", text)
    return (m.group(1) if m else text).strip()


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def bare(name):
    """A style name without its parentheticals, for matching table cells to entries."""
    return re.sub(r"\s*\([^)]*\)", "", name.replace("*", "")).strip().lower()


def parse():
    groups, section, current = {s: [] for s in SECTIONS}, None, None
    rows, in_chooser = [], False
    for line in (HERE / "motion-styles.md").read_text().splitlines():
        if line.startswith("## "):
            title = line[3:].strip()
            section = title if title in SECTIONS else None
            in_chooser = title == CHOOSER
            current = None
            continue
        if in_chooser and line.startswith("| ") and not line.startswith("| The content"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) == 3 and not set(cells[0]) <= set("-: "):
                rows.append(cells)
            continue
        if not section:
            continue
        m = entry_re.match(line)
        if m:
            best = best_re.search(re.sub(r"[*`]", "", m.group(2)))
            current = {"name": m.group(1).replace("*", ""), "desc": first_sentence(m.group(2)),
                       "best": best.group(1) if best else ""}
            continue
        p = preview_re.search(line)
        if current and p:
            ex = example_re.search(line).group(1).strip()
            link = link_re.search(ex)
            note = link_re.sub(r"\1", ex) if link else ex
            cost = cost_re.search(line)
            uses = uses_re.search(line)
            current["cost"] = cost.group(1) if cost else ""
            spec = spec_re.search(line)
            current["spec"] = spec.group(1) if spec else ""
            current["uses"] = [u.strip() for u in uses.group(1).split(",")] if uses else []
            current.update(img=p.group(1), title=link.group(1) if link else note,
                           url=link.group(2) if link else None,
                           note=note if link and not ex.startswith("[") else "")
            groups[section].append(current)
            current = None
    return groups, rows


def split_alts(cell):
    """Split 'A (x, y), B' on commas outside parentheses."""
    out, depth, buf = [], 0, ""
    for ch in cell:
        depth += ch == "("
        depth -= ch == ")"
        if ch == "," and depth == 0:
            out.append(buf.strip())
            buf = ""
        else:
            buf += ch
    return out + [buf.strip()] if buf.strip() else out


def matcher(styles):
    keyed = [(bare(s["name"]), s) for s in styles]

    def find(label):
        q = bare(label)
        for test in (lambda k: k == q, lambda k: k.startswith(q), lambda k: q.startswith(k)):
            hits = [s for k, s in keyed if test(k)]
            if len(hits) == 1:
                return hits[0]
        words = {w for w in re.findall(r"[a-z0-9-]+", q) if len(w) > 2}
        scored = sorted(((len(words & set(re.findall(r"[a-z0-9-]+", k))), s) for k, s in keyed),
                        key=lambda x: -x[0])
        if scored and scored[0][0] and (len(scored) == 1 or scored[0][0] > scored[1][0]):
            return scored[0][1]
        print(f"warning: chooser row names '{label}', which matches no style")
        return None
    return find


ARROW = ('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7l7 7l-7 7"/></svg>')
PLAY = ('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 '
        '6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>')


def style_link(label, find, cls="link", arrow=False):
    s = find(label)
    text = html.escape(label)
    if not s:
        return text
    if arrow:  # keep the arrow on the line of the last word
        head, _, last = label.rpartition(" ")
        text = (html.escape(head) + " " if head else "") + f'<span class="nw">{html.escape(last)}{ARROW}</span>'
    return f'<a class="{cls}" href="#{slug(s["name"])}" data-jump>{text}</a>'


def chooser(rows, find):
    items = []
    for q, rec, alts in rows:
        alt_links = ", ".join(style_link(a, find) for a in split_alts(alts))
        items.append(f'<li><span class="q">{html.escape(q)}</span>'
                     f'<span class="rec">{style_link(rec, find, "link", arrow=True)}</span>'
                     f'<span class="alts">Or {alt_links}</span></li>')
    return f'''<section class="chooser sec" id="chooser" aria-labelledby="h-chooser">
<div class="sec-head"><h2 id="h-chooser">Styles by what the video has to do</h2>
<p class="lead">Not sure which style? Find what your video mostly is. Each line gives Claude's first pick, then two alternatives.</p></div>
<div class="starts-head" aria-hidden="true"><span>The video is mostly</span><span>Claude's first pick, then the alternatives</span></div>
<ul class="starts">{"".join(items)}</ul>
</section>'''


def meter(n, of):
    return '<span class="meter" aria-hidden="true">' + "".join(
        f'<i{" class=on" if i < n else ""}></i>' for i in range(of)) + "</span>"


def card(s):
    title = html.escape(s["title"])
    link = (f'<a class="link" href="{html.escape(s["url"])}" target="_blank" rel="noopener">{title}</a>'
            if s["url"] else f"<span>{title}</span>")
    note = f'<p class="note">{html.escape(s["note"])}</p>' if s.get("note") else ""
    cost = s.get("cost", "")
    level = TIERS.index(cost) + 1 if cost in TIERS else 0
    badge = (f'<span class="cost">{meter(level, len(TIERS))}Likely cost: {html.escape(cost)}</span>'
             if cost else "")
    tags = "".join(f"<li>{html.escape(u)}</li>" for u in s["uses"])
    best = f'<p class="best"><b>Best for</b> {html.escape(s["best"])}</p>' if s["best"] else ""
    img = "references/" + s["img"]  # the page lives in the skill root
    thumb_label = f'Watch the example: {title}' if s["url"] else f'{html.escape(s["name"])} preview, full size'
    return f"""<article class="style" id="{slug(s['name'])}" data-cost="{html.escape(cost)}" data-uses="{html.escape('|'.join(s['uses']))}">
  <div class="sbody">
    <h3>{html.escape(s['name'])}</h3>
    <p>{html.escape(s['desc'])}</p>{best}{note}
    <div class="smeta">{badge}<ul class="tags" aria-label="Use for">{tags}</ul></div>
    <p class="ex">{PLAY}{link}</p>
  </div>
</article>"""


def chip_row(label, group, values):
    chips = f'<button type="button" class="chip" data-group="{group}" data-value="all" aria-pressed="true">All <span></span></button>' + "".join(
        f'<button type="button" class="chip" data-group="{group}" data-value="{html.escape(v)}" aria-pressed="false">{html.escape(v)} <span></span></button>'
        for v in values)
    return f'<div class="frow" role="group" aria-label="Filter by {label.lower()}"><span class="flabel" aria-hidden="true">{label}</span><div class="fchips">{chips}</div></div>'


def main():
    groups, rows = parse()
    styles = [s for v in groups.values() for s in v]
    total = len(styles)
    for s in styles:
        if not s["best"]:
            print(f"warning: '{s['name']}' has no 'Best for' sentence")
        if not s["uses"]:
            print(f"warning: '{s['name']}' has no 'Use for' tags")
        for u in s["uses"]:
            if u not in USES:
                print(f"warning: '{s['name']}' has an unknown use-case tag '{u}'")
    find = matcher(styles)
    filterbar = f'''<div class="filters" id="filters">
{chip_row("Use case", "use", USES)}
{chip_row("Likely cost", "cost", TIERS)}
<p class="status" aria-live="polite"><span id="count"></span> <button type="button" class="clear link" hidden>Clear filters</button><span class="fnote">Pick as many as you like in each row. A style shows if it matches one of your use cases and one of your costs.</span></p>
</div>'''
    body = "\n".join(
        f'<section class="sgroup"><h2>{html.escape(sec)}</h2><div class="sgrid">\n' + "\n".join(card(s) for s in items) + "\n</div></section>"
        for sec, items in groups.items())
    page = (HERE / "guide-template.html").read_text()
    for key, value in {"{{CHOOSER}}": chooser(rows, find), "{{FILTERS}}": filterbar,
                       "{{SECTIONS}}": body, "{{TOTAL}}": str(total), "{{SERVICES}}": services_html()}.items():
        page = page.replace(key, value)
    (HERE.parent / "guide.html").write_text(page)
    print(f"guide.html: {total} styles, {len(rows)} chooser rows")
    write_index(groups)


def services_html():
    """The services section of the guide and references/services.md, both from services.json."""
    data = json.loads((HERE / "services.json").read_text())
    out, md = [], ["# Services Claude can call", "",
                   "Generated from `services.json` by `build-style-gallery.py`. Edit the JSON, then run `python3 references/build-style-gallery.py`.", "",
                   "Claude calls these through the agents in `../agents/`, through MCP servers or through command lines. Each is optional unless the table says always. `tooling.md` says how to check for one and how to install it. Marks belong to their owners and name the product only.", ""]
    for g in data:
        out.append(f'<h3 class="svc-head">{html.escape(g["group"])}</h3><div class="svc-grid">')
        md += [f"## {g['group']}", "", "| Service | Used | What it does |", "|---|---|---|"]
        for i in g["items"]:
            if i["logo"]:
                tile = f'<span class="svc-logo"><img src="references/guide/services/{i["logo"]}.svg" alt="" width="28" height="28" loading="lazy"></span>'
            else:
                tile = f'<span class="svc-logo mono" aria-hidden="true">{html.escape(i["mono"])}</span>'
            out.append(f'<a class="card svc" href="{html.escape(i["url"])}" target="_blank" rel="noopener">{tile}<span><b>{html.escape(i["name"])}</b>'
                       f'<em>{html.escape(i["when"])}</em><span>{html.escape(i["what"])}</span></span></a>')
            md.append(f"| [{i['name']}]({i['url']}) | {i['when']} | {i['what']} |")
        out.append("</div>")
        md.append("")
    (HERE / "services.md").write_text("\n".join(md))
    return "\n".join(out)


def write_index(groups):
    """A compact menu for intake: one line per style. The full entry stays in motion-styles.md."""
    out = ["# Style index", "",
           "Generated by `build-style-gallery.py` from `motion-styles.md`; don't edit by hand. "
           "Use it with the chooser table in `motion-styles.md` to recommend a style. Once a style is chosen, "
           "read only that style's full entry in `motion-styles.md` (search for its name).", ""]
    for section, styles in groups.items():
        out += [f"## {section}", ""]
        for s in styles:
            best = f" Best for {s['best']}." if s["best"] else ""
            spec = f" · Spec: `{s['spec']}`" if s["spec"] else ""
            out.append(f"- **{s['name']}:** {s['desc']}{best} · Use for: {', '.join(s['uses'])} · Likely cost: {s['cost']}{spec}")
        out.append("")
    (HERE / "style-index.md").write_text("\n".join(out))
    print(f"style-index.md: {sum(len(v) for v in groups.values())} styles")


if __name__ == "__main__":
    main()
