// Keynote GUI scripting (JXA + System Events) for effects Keynote's
// AppleScript dictionary cannot set: build effects and Magic Move matching.
// Needs Accessibility permission for the app running osascript. Works only on
// the named document, which it keeps frontmost; don't click in Keynote while
// it runs.
//
// Usage: osascript -l JavaScript gui.js "<Document.key>" <cmd> [args]
//   apply <deck.keynote.json> [from] [to]   swap builds for the sidecar's kfx effects
//   match <deck.keynote.json>               set every Magic Move match in the sidecar
//   match <slide> ["By Word"|"By Character"|"By Object"]
//   probe <slide> <object name> ["Build In"|"Action"|"Build Out"]   print the current effect
//   effects <slide> <object name> [tab]     list the effects Keynote offers for that object
const se = Application("System Events");
const kn = Application("Keynote");
const p = se.processes["Keynote"];
let DOC = "";

function readJson(f) {
  const s = $.NSString.stringWithContentsOfFileEncodingError(f, $.NSUTF8StringEncoding, null);
  if (!s || s.isNil()) throw new Error(`cannot read ${f}`);
  return JSON.parse(s.js);
}
// Window titles may or may not show the .key extension
function win() {
  const want = [DOC, DOC.replace(/\.key$/, "")];
  const w = p.windows().find((x) => { try { return want.includes(x.name()); } catch (e) { return false; } });
  if (!w) throw new Error(`no Keynote window for ${DOC}`);
  return w;
}
function isFront() {
  try { return [DOC, DOC.replace(/\.key$/, "")].includes(p.windows[0].name()); } catch (e) { return false; }
}
function front() {
  kn.activate();
  delay(0.3);
  const w = win();
  if (!isFront()) { w.actions["AXRaise"].perform(); delay(0.5); }
  if (!isFront()) throw new Error(`${DOC} is not frontmost; close dialogs and retry`);
  return w;
}
function goSlide(n) {
  const d = kn.documents.byName(DOC);
  d.currentSlide = d.slides[n - 1];
  delay(0.35);
}
function ensureObjectList(w) {
  const has = () => { try { return w.splitterGroups[0].scrollAreas[1].outlines.length > 0; } catch (e) { return false; } };
  if (has()) return;
  const vm = () => p.menuBars[0].menuBarItems["View"].menus[0];
  // a freshly imported window can open with the navigator collapsed
  if (vm().menuItems.name().includes("Hide Object List")) { vm().menuItems["Hide Object List"].click(); delay(0.8); }
  if (!has()) { vm().menuItems["Navigator"].click(); delay(1); }
  if (vm().menuItems.name().includes("Show Object List")) { vm().menuItems["Show Object List"].click(); delay(1); }
  if (!has()) throw new Error("object list not available (View > Navigator, then View > Show Object List)");
}
function rowFor(w, name) {
  const ol = w.splitterGroups[0].scrollAreas[1].outlines[0];
  for (const r of ol.rows()) {
    let v = null;
    try { v = r.uiElements[0].textFields[0].value(); } catch (e) {}
    if (v === name) return r;
  }
  return null;
}
function animate(w) {
  const rb = w.toolbars[0].groups[0].radioButtons().find((b) => b.description() === "Animate");
  if (!rb) throw new Error("no Animate button in the toolbar");
  if (rb.value() !== 1) { rb.click(); delay(0.4); }
}
function tab(w, label) {
  const rg = w.splitterGroups[0].radioGroups().find((g) => { try { return g.radioButtons().some((b) => b.description() === "Build In"); } catch (e) { return false; } });
  if (!rg) throw new Error("Animate inspector tabs not found");
  const b = rg.radioButtons().find((x) => x.description() === label);
  if (!b) throw new Error(`no ${label} tab`);
  if (b.value() !== 1) { b.click(); delay(0.35); }
}
function effectLabel(w) {
  const t = w.splitterGroups[0].staticTexts().map((x) => { try { return x.value(); } catch (e) { return ""; } }).filter((v) => v && v !== "Appearance");
  return t.join("/");
}
function select(w, slide, name) {
  goSlide(slide);
  const r = rowFor(w, name);
  if (!r) throw new Error(`no object "${name}" on slide ${slide}`);
  r.selected = true;
  delay(0.3);
}
function changeButton(sg) {
  const kids = sg.uiElements();
  for (let i = 0; i < kids.length; i++) {
    let r = "", n = "";
    try { r = kids[i].role(); } catch (e) {}
    if (r !== "AXButton") continue;
    try { n = kids[i].name(); } catch (e) {}
    if (n === "Change" || n === "Add an Effect") return i;
  }
  throw new Error("no Change button");
}
function listEffects(w) {
  const sg = w.splitterGroups[0];
  const idx = changeButton(sg);
  sg.uiElements[idx].click();
  delay(1);
  let names = [];
  try { names = sg.uiElements[idx].uiElements[0].uiElements[0].uiElements().map((b) => { try { return b.name(); } catch (e) { return ""; } }).filter(Boolean); } catch (e) {}
  se.keyCode(53);
  delay(0.4);
  return [...new Set(names)].join(", ");
}
function setEffect(w, effect) {
  const sg = w.splitterGroups[0];
  const idx = changeButton(sg);
  let bs = [];
  for (let tries = 0; tries < 3 && !bs.length; tries++) {
    if (tries) { se.keyCode(53); delay(0.5); }
    sg.uiElements[idx].click();
    delay(0.8 + tries * 0.5);
    try {
      const sa = sg.uiElements[idx].uiElements[0].uiElements[0];
      bs = sa.uiElements().filter((b) => { try { return b.name() === effect; } catch (e) { return false; } });
    } catch (e) { bs = []; }
  }
  if (!bs.length) { se.keyCode(53); throw new Error(`effect "${effect}" not offered for this object`); }
  bs[bs.length - 1].click();
  delay(0.6);
}
// Magic Move "Match" lives in the Animate inspector when nothing is selected
function setMatch(w, slide, mode) {
  goSlide(slide);
  try { p.menuBars[0].menuBarItems["Edit"].menus[0].menuItems["Deselect All"].click(); } catch (e) {}
  delay(0.5);
  const sg = w.splitterGroups[0];
  const sa = sg.scrollAreas().find((a) => { try { return a.staticTexts().some((t) => t.value() === "Match"); } catch (e) { return false; } });
  if (!sa) throw new Error(`no Match control on slide ${slide}: is its transition Magic Move?`);
  const pu = sa.popUpButtons()[0];
  pu.click(); delay(0.5);
  pu.menus[0].menuItems[mode].click(); delay(0.4);
  return pu.value();
}
function save() { try { kn.documents.byName(DOC).save(); } catch (e) {} }

function run(argv) {
  DOC = argv[0] || "";
  const cmd = argv[1];
  if (!DOC || !cmd) throw new Error('usage: gui.js "<Document.key>" apply|match|probe ...');
  if (!se.uiElementsEnabled()) throw new Error("Accessibility permission is off: allow your terminal (or agent app) in System Settings > Privacy & Security > Accessibility");
  if (!kn.documents.name().includes(DOC)) throw new Error(`no open Keynote document named ${DOC}`);
  const w = front();
  ensureObjectList(w);
  animate(w);
  if (cmd === "probe") {
    select(w, +argv[2], argv[3]);
    tab(w, argv[4] || "Build In");
    return effectLabel(w);
  }
  if (cmd === "effects") {
    select(w, +argv[2], argv[3]);
    tab(w, argv[4] || "Build In");
    return listEffects(w);
  }
  if (cmd === "apply") {
    const meta = readJson(argv[2]);
    const from = +(argv[3] || 1), to = +(argv[4] || 9999);
    const todo = (meta.kfx || []).filter((k) => k.slide >= from && k.slide <= to);
    const out = [];
    let bad = 0;
    for (const k of todo) {
      try {
        front();
        select(w, k.slide, k.name);
        tab(w, k.tab || (k.out ? "Build Out" : "Build In"));
        setEffect(w, k.effect);
        out.push(`ok ${k.slide} ${k.name} -> ${effectLabel(w)}`);
      } catch (e) { bad++; out.push(`ERR ${k.slide} ${k.name} ${k.effect}: ${e.message}`); }
    }
    save();
    out.push(`${todo.length - bad} of ${todo.length} effects applied${bad ? `, ${bad} failed (re-run that slide range)` : ""}`);
    return out.join("\n");
  }
  if (cmd === "match") {
    if (/\.json$/.test(argv[2] || "")) {
      const out = (readJson(argv[2]).match || []).map((m) => {
        try { front(); return `ok ${m.slide} -> ${setMatch(w, m.slide, m.mode)}`; } catch (e) { return `ERR ${m.slide}: ${e.message}`; }
      });
      save();
      return out.join("\n") || "no matches in sidecar";
    }
    const r = setMatch(w, +argv[2], argv[3] || "By Word");
    save();
    return r;
  }
  throw new Error(`unknown command ${cmd}`);
}
