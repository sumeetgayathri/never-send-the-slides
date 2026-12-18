// zen.js: helpers for Presentation Zen decks in any brand, with PowerPoint
// Morph on every slide and click builds tied to the narration. Colours, fonts,
// logo, copy rules and minimum sizes come from a theme (theme.json).
//
// Usage from a deck script:
//   const zen = require("<skill>/scripts/zen.js");
//   const deck = zen.createDeck({ title, author, narration: "talk.srt", theme: "../theme.json" });
//   const { W, H, MARGIN, C } = deck;
//   const s = deck.slide({ from: 0, to: 9 });
//   deck.head(s, "One idea per slide", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
//   await deck.write("out/deck.pptx");
//
// Keynote: build items may carry kfx: "Drop" (a Keynote build effect) and a
// slide may carry match: "By Word". When any are used, or createDeck gets
// keynote: true, write() also saves <deck>.keynote.json beside the pptx with
// the presenter notes, the effect swaps and the Magic Move matches that
// scripts/keynote/ applies after import. Decks without them build unchanged.
//
// CLI:
//   node zen.js cues <narration file>   prints numbered cues to plan against
//   node zen.js theme [theme.json]      prints the resolved theme and palette roles
//
// Dependencies (install next to the deck script): pptxgenjs sharp jszip react react-dom react-icons

const fs = require("fs");
const path = require("path");

// Dependencies live in the deck folder (setup.sh), not in the skill, so
// resolve them from the working directory first
const cwdRequire = require("module").createRequire(path.join(process.cwd(), "index.js"));
function dep(name) {
  try {
    return cwdRequire(name);
  } catch {
    return require(name);
  }
}

const W = 13.333;
const H = 7.5;
const DEFAULT_THEME = path.join(__dirname, "../themes/default.json");

// ---------- theme ----------
// A theme is a small JSON file (see references/theme.md). loadTheme accepts
// an object, a path, or nothing (then ./theme.json, ../theme.json, or the
// neutral default). Paths inside the theme resolve relative to its file.
const hex = (v) => {
  if (v === undefined || v === null) return v;
  let s = String(v).trim().replace(/^#/, "").toUpperCase();
  if (/^[0-9A-F]{3}$/.test(s)) s = s.split("").map((c) => c + c).join("");
  if (!/^[0-9A-F]{6}$/.test(s)) throw new Error(`theme: "${v}" is not a hex colour`);
  return s;
};
const luminance = (h) => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [luminance(hex(a)), luminance(hex(b))].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const isDark = (h) => luminance(hex(h)) < 0.18;
const mix = (a, b, t) =>
  [0, 2, 4].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("").toUpperCase();

const WEIGHT_NAMES = { 100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" };

// PowerPoint picks a face by family name plus a bold flag, so only Regular and
// Bold live inside the family. Other weights are their own family, named
// "<Family> <WeightName>" (the convention of static font files and of
// setup.sh's generated instances). `faces` in the theme overrides this.
function faceFor(font, weight) {
  const w = Number(weight) || 400;
  if (font.faces && font.faces[w]) return { fontFace: font.faces[w], bold: false };
  if (w === 400) return { fontFace: font.family, bold: false };
  if (w === 700) return { fontFace: font.family, bold: true };
  return { fontFace: `${font.family} ${WEIGHT_NAMES[w] || w}`, bold: false };
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    throw new Error(`theme: cannot read ${file}: ${e.message}`);
  }
}

function loadTheme(theme) {
  let raw = theme;
  let base = process.cwd();
  if (raw === undefined || raw === null || raw === "") {
    raw = ["theme.json", "../theme.json"].map((f) => path.resolve(f)).find((f) => fs.existsSync(f)) || DEFAULT_THEME;
  }
  if (typeof raw === "string") {
    base = path.dirname(path.resolve(raw));
    raw = readJson(path.resolve(raw));
  }
  const def = readJson(DEFAULT_THEME);
  const t = {
    ...def,
    ...raw,
    colors: { ...def.colors, ...(raw.colors || {}) },
    fonts: { heading: { ...def.fonts.heading, ...((raw.fonts || {}).heading || {}) }, body: { ...def.fonts.body, ...((raw.fonts || {}).body || {}) } },
    copy: { ...def.copy, ...(raw.copy || {}) },
    sizes: { ...def.sizes, ...(raw.sizes || {}) },
    logo: raw.logo === undefined ? null : raw.logo,
  };
  // A theme that overrides the palette without listing accents still gets the
  // default accents; a theme with its own accents never mixes in the defaults
  if (raw.colors && raw.colors.accents) t.colors.accents = raw.colors.accents;
  const accents = (t.colors.accents || []).map(hex);
  if (accents.length < 4 || accents.length > 6) console.warn(`theme: ${accents.length} accent colours; 4 to 6 work best`);
  const c = {};
  for (const [k, v] of Object.entries(t.colors)) if (k !== "accents" && typeof v === "string") c[k] = hex(v);
  // Derived roles, so a theme only has to name the essentials
  c.bgAlt = c.bgAlt || "FFFFFF";
  c.ink = c.ink || c.text;
  c.onDark = c.onDark || (isDark(c.dark) ? "FFFFFF" : c.text);
  c.onDarkMuted = c.onDarkMuted || mix(c.onDark, c.dark, 0.3);
  c.surface = c.surface || "FFFFFF";
  c.rule = c.rule || mix(c.bg, c.text, 0.18);
  c.track = c.track || mix(c.bg, c.text, 0.12);
  c.card = c.card || mix(c.bg, c.text, 0.08);
  c.device = c.device || c.ink;
  c.shadow = c.shadow || c.dark;
  t.colors = { ...c, accents };
  if (t.logo) {
    const lg = typeof t.logo === "string" ? { path: t.logo } : { ...t.logo };
    for (const k of ["path", "darkPath"]) if (lg[k]) lg[k] = path.resolve(base, lg[k]);
    lg.on = lg.on || ["bg", "bgAlt"];
    if (lg.path && !fs.existsSync(lg.path)) console.warn(`theme: logo not found at ${lg.path}`);
    t.logo = lg;
  }
  t.fonts.heading.weight = Number(t.fonts.heading.weight || 700);
  t.fonts.body.weights = (t.fonts.body.weights || [400, 700]).map(Number);
  t.base = base;
  return t;
}

// Palette with semantic role names, so deck scripts read the same in any
// brand: C.bg, C.bgAlt, C.dark, C.text, C.ink, C.muted, C.onDark,
// C.onDarkMuted, C.rule, C.track, C.card, C.surface, C.device, C.white,
// C.accent1..C.accent6 (cycled when the theme has fewer) and C.accents.
function paletteOf(t) {
  const c = t.colors;
  const p = { ...c, white: "FFFFFF", accents: [...c.accents] };
  for (let i = 0; i < 6; i++) p[`accent${i + 1}`] = c.accents[i % c.accents.length];
  return p;
}

// Module-level C and fonts reflect the most recently created deck (or the
// default theme before any deck exists). C is one live object, so a script
// that destructured it before createDeck still sees the deck's theme.
const C = {};
const FONTS = {};
let MARGIN = 0.8;
function applyGlobals(t) {
  for (const k of Object.keys(C)) delete C[k];
  Object.assign(C, paletteOf(t));
  FONTS.HF = t.fonts.heading.family;
  FONTS.BF = t.fonts.body.family;
  MARGIN = t.sizes.margin;
}
applyGlobals(loadTheme(DEFAULT_THEME));

// Width/height ratio of a PNG or JPEG without decoding it
function imageRatio(file) {
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) === 0x89504e47) return b.readUInt32BE(16) / b.readUInt32BE(20);
  if (b[0] === 0xff && b[1] === 0xd8) {
    let o = 2;
    while (o < b.length) {
      const m = b[o + 1];
      const len = b.readUInt16BE(o + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return b.readUInt16BE(o + 7) / b.readUInt16BE(o + 5);
      o += 2 + len;
    }
  }
  throw new Error(`logo: cannot read the size of ${file}; use a PNG or JPEG, or set logo.ratio`);
}

// ---------- narration ----------
// Accepts an .srt (timed) or a plain script (one cue per sentence, so a slide
// can start mid-line). Timed cues use seconds; untimed cues use their index,
// so `from`/`to` on a slide work the same way for both.
function parseNarration(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/\r/g, "").trim();
  const srtLike = /^\d+\n\d{2}:\d{2}:\d{2}[,.]\d{3} -->/m.test(raw);
  if (srtLike) {
    return {
      timed: true,
      cues: raw.split(/\n\n+/).map((block) => {
        const lines = block.split("\n");
        const i = lines.findIndex((l) => l.includes("-->"));
        const [h, m, s] = lines[i].split(" --> ")[0].replace(",", ".").split(":");
        return { t: +h * 3600 + +m * 60 + +s, text: lines.slice(i + 1).join(" ").trim() };
      }),
    };
  }
  const cues = [];
  for (const line of raw.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const parts = line.match(/[^.!?]+(?:[.!?]+["'”’)]*|$)/g) || [line];
    for (const p of parts) if (p.trim()) cues.push({ t: cues.length, text: p.trim() });
  }
  return { timed: false, cues };
}

const stamp = (t) =>
  `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

// ---------- deck ----------
function createDeck({ title = "Presentation", author = "", narration, morphMs = 1100, theme, keynote = false } = {}) {
  const pptxgen = dep("pptxgenjs");
  const T = loadTheme(theme);
  applyGlobals(T);
  const C = paletteOf(T);
  const HF = T.fonts.heading.family;
  const BF = T.fonts.body.family;
  const MARGIN = T.sizes.margin;
  const MIN_TEXT = T.sizes.minText;
  const MIN_HEAD = T.sizes.minHeadline;
  const headFace = faceFor(T.fonts.heading, T.fonts.heading.weight);
  const bodyFace = faceFor(T.fonts.body, T.fonts.body.weights[0]);
  const bodyBoldFace = faceFor(T.fonts.body, T.fonts.body.weights[T.fonts.body.weights.length - 1]);
  const fonts = { head: headFace, body: bodyFace, bodyBold: bodyBoldFace };

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: headFace.fontFace, bodyFontFace: bodyFace.fontFace };
  pres.title = title;
  if (author) pres.author = author;

  const story = narration ? parseNarration(narration) : { timed: false, cues: [] };
  const meta = [];
  const metaOf = new WeakMap();
  const copyLog = []; // { slide, str, size, head } for the copy check at write time

  // A slide with a full-bleed "!!bg" rectangle, so background colour changes
  // morph smoothly.
  //   bg       a colour; defaults to the theme's C.bg. Use C.dark for emphasis
  //   from/to  narration range (seconds for SRT, cue index for plain scripts)
  //   say      lines to say, overriding the narration range
  //   builds   one entry per click: { on: '"trigger words"', items: [...], what }
  //            or a bare array of items. Items are shape names or
  //            { n, fx, after, delay, dur } (see EFFECTS)
  //   delivery how to deliver it: pauses, emphasis, eye contact (string or list)
  //   why      the one idea this slide carries (helps when ad-libbing)
  //   match    Keynote only: Magic Move matching for the transition OUT of
  //            this slide ("By Word" or "By Character")
  // Build items may add kfx: "<Keynote effect>" (e.g. "Drop", "Line Draw"); it
  // is ignored by PowerPoint and applied by scripts/keynote/gui.js
  function slide({ bg = C.bg, from, to, say, builds = [], cues = [], delivery, why, match } = {}) {
    const s = pres.addSlide();
    bg = hex(bg);
    s.background = { color: bg };
    s.addShape("rect", { x: 0, y: 0, w: W, h: H, fill: { color: bg }, line: { type: "none" }, objectName: "!!bg" });
    const m = { builds: [], cues: [...cues], say, from, to, delivery, why, match, bg };
    meta.push(m);
    metaOf.set(s, m);
    setBuilds(m, builds);
    return s;
  }
  const bgOf = (s) => (metaOf.get(s) || {}).bg || C.bg;
  const darkSlide = (s) => isDark(bgOf(s));
  // Default text colour for a role on this slide: light text on dark slides
  const ink = (s, role = "text") => (darkSlide(s) ? (role === "muted" ? C.onDarkMuted : C.onDark) : C[role]);

  function setBuilds(m, groups) {
    m.builds = groups.map((g, i) => {
      const items = Array.isArray(g) ? g : g.items;
      if (!Array.isArray(g)) {
        if (g.on) m.cues[i] = g.what ? `${g.on}: ${g.what}` : g.on;
      }
      return items.map((it) => (typeof it === "string" ? { n: it } : { ...it }));
    });
  }
  // Replace a slide's click builds after its shapes exist
  function builds(s, groups) {
    setBuilds(metaOf.get(s), groups);
  }
  function addToBuild(s, index, ...items) {
    metaOf.get(s).builds[index].push(...items.map((it) => (typeof it === "string" ? { n: it } : it)));
  }

  // Speaker notes: SAY (exact words, timed), CLICKS (what each click reveals
  // and the word that triggers it), DELIVERY (coaching), WHY (the idea)
  // kfx: per-click lists of Keynote effects, when writing Keynote notes
  function notesFor(m, index, kfx) {
    const lines =
      m.say !== undefined
        ? [].concat(m.say)
        : m.from === undefined
          ? []
          : story.cues
              .filter((c) => c.t >= m.from && c.t < (m.to ?? Infinity))
              .map((c) => (story.timed ? `[${stamp(c.t)}] ${c.text}` : c.text));
    const out = [];
    if (m.why) out.push(`WHY THIS SLIDE: ${m.why}`, "");
    if (lines.length) out.push("SAY", ...lines, "");
    const fxNote = (i) => (kfx && kfx[i] && kfx[i].length ? ` (${kfx[i].join(", ")})` : "");
    const clicks = m.builds.length ? m.builds.map((_, i) => `${i + 1}. ${m.cues[i] || "click to reveal the next element"}${fxNote(i)}`) : [];
    if (clicks.length) out.push(`CLICKS (${clicks.length})`, ...clicks, "");
    out.push(`ADVANCE: click to the next slide (${kfx ? "Magic Move" : "Morph transition"})` + (index === meta.length - 1 ? ". This is the last slide." : ""));
    if (m.delivery) out.push("", "DELIVERY", ...[].concat(m.delivery).map((d) => `- ${d}`));
    return out.join("\n");
  }

  const shadow = (o = {}) => ({ type: "outer", color: C.shadow, opacity: 0.16, blur: 14, offset: 4, angle: 90, ...o });

  // Map the theme's family names to real faces: fontFace HF means the heading
  // face at the theme's heading weight; BF (or no font) with bold means the
  // body's bold weight. Any other font name passes through untouched.
  const isHeadText = (o) => (o.heading && (o.fontFace === undefined || o.fontFace === HF)) || (o.fontFace === HF && HF !== BF);
  function resolveFont(o) {
    const out = { ...o };
    delete out.heading;
    delete out.headline;
    if (isHeadText(o)) Object.assign(out, o.bold === false ? faceFor(T.fonts.heading, 400) : headFace);
    else if (o.fontFace === undefined || o.fontFace === BF) Object.assign(out, o.bold ? bodyBoldFace : bodyFace);
    return out;
  }
  // Every text in the deck goes through here, so fonts resolve and the copy
  // check sees it. Rich-text runs inherit the outer font and resolve the same way.
  function addText(s, str, o) {
    const outer = { fontFace: BF, ...o };
    const runs = Array.isArray(str)
      ? str.map((r) => (r && r.options && (r.options.fontFace !== undefined || r.options.bold !== undefined)
          ? { ...r, options: resolveFont({ fontFace: outer.fontFace, heading: outer.heading, bold: outer.bold, ...r.options }) }
          : r))
      : str;
    const plain = Array.isArray(str) ? str.map((r) => (typeof r === "string" ? r : r.text || "")).join(" ") : String(str);
    copyLog.push({ slide: meta.length, str: plain, size: o.fontSize || 18, head: !!o.headline });
    s.addText(runs, resolveFont(outer));
  }

  function text(s, str, o) {
    addText(s, str, { isTextBox: true, margin: 0, color: ink(s, "text"), valign: "top", fit: "none", ...o });
  }
  // Content headline; keep the default name so headlines cross-morph
  function head(s, str, o = {}) {
    text(s, str, { fontFace: HF, bold: true, heading: true, headline: true, fontSize: Math.max(36, MIN_HEAD), objectName: "!!head", ...o });
  }
  // Big conviction line for emphasis slides (usually on bg: C.dark)
  function statement(s, str, o = {}) {
    text(s, str, { x: MARGIN, y: 1.5, w: W - 2 * MARGIN - 0.1, h: 3.6, fontFace: HF, bold: true, heading: true, headline: true, fontSize: 52, objectName: "!!statement", ...o });
  }
  // Small coloured line above a headline
  function kicker(s, str, o = {}) {
    text(s, str, { x: MARGIN, y: 0.95, w: 10, h: 0.5, fontSize: 20, bold: true, color: C.accent1, objectName: "!!kicker", ...o });
  }

  // Text inside a shape must go through addText({ shape }); addShape ignores text
  function circle(s, o) {
    const { x, y, d, color = C.accent1, name, label, labelSize = 40, labelColor, transparency, font = HF, line } = o;
    const base = { x, y, w: d, h: d, fill: { color, transparency }, line: line || { type: "none" }, objectName: name };
    if (label) {
      const lc = labelColor || (isDark(color) || contrast(color, "FFFFFF") >= 2.6 ? "FFFFFF" : C.text);
      addText(s, label, { ...base, shape: "ellipse", fontFace: font, bold: true, heading: font === HF, fontSize: labelSize, color: lc, align: "center", valign: "middle", margin: 0.08 });
    } else {
      s.addShape("ellipse", base);
    }
  }
  function pill(s, str, o) {
    const { x, y, w, h = 0.8, color = C.accent1, name, fontSize = 18, fill = C.surface, textColor = C.ink } = o;
    addText(s, str, {
      shape: "roundRect", x, y, w, h, rectRadius: h / 2, fill: { color: fill }, line: { color, width: 1.5 },
      fontFace: BF, bold: true, fontSize, color: textColor, align: "center", valign: "middle", margin: 0, shadow: shadow(), objectName: name,
    });
  }
  function card(s, o) {
    const { x, y, w, h, name, radius = 0.14, fill = C.surface, rotate } = o;
    s.addShape("roundRect", { x, y, w, h, rectRadius: radius, rotate, fill: { color: fill }, line: { type: "none" }, shadow: shadow(), objectName: name });
  }
  // Section badge in the top-left; a big circle on an earlier slide with the
  // same name shrinks into it
  function badge(s, name, label, color = C.accent1, o = {}) {
    circle(s, { x: MARGIN, y: 0.55, d: 1.1, color, name, label, labelSize: label.length > 2 ? 15 : 36, font: label.length > 2 ? BF : HF, ...o });
  }
  // Headline position that sits beside a badge
  const BADGE_HEAD = { x: MARGIN + 1.4, y: 0.78, w: W - 2 * MARGIN - 1.4 - 0.03, h: 0.9 };

  // The theme's logo, only on the backgrounds the theme allows. On a dark
  // slide it uses logo.darkPath when the theme has one; otherwise it warns
  // and leaves the logo off.
  const allowedBg = () => (T.logo ? T.logo.on.map((r) => (C[r] ? C[r] : hex(r))) : []);
  let logoRatio = null;
  function logo(s, x = MARGIN, y, w = T.logo && T.logo.width ? T.logo.width : 2.4) {
    if (!T.logo || !T.logo.path) {
      if (!logo.warned) console.warn("logo() called but the theme has no logo; skipped");
      logo.warned = true;
      return;
    }
    const bg = bgOf(s);
    let file = T.logo.path;
    if (!allowedBg().includes(bg)) {
      if (T.logo.darkPath && darkSlide(s)) file = T.logo.darkPath;
      else {
        console.warn(`slide ${meta.length}: the theme does not allow the logo on #${bg} (allowed: ${T.logo.on.join(", ")}); skipped`);
        return;
      }
    }
    logoRatio = logoRatio || T.logo.ratio || imageRatio(T.logo.path);
    const h = w / logoRatio;
    s.addImage({ path: file, x, y: y ?? H - 0.5 - h, w, h, objectName: "!!logo" });
  }

  function image(s, file, o) {
    s.addImage({ path: file, ...o });
  }
  // Full-bleed photo; pre-fade a side with sharp (see fadePhoto) so text reads
  function photo(s, file, name = "photo") {
    s.addImage({ path: file, x: 0, y: 0, w: W, h: H, sizing: { type: "cover", w: W, h: H }, objectName: name });
  }

  // ---------- motif line ----------
  // Same point count for every kind, so Morph reshapes one line into another
  const SIG_N = 220;
  const SIGNALS = {
    pulse: (u) => 0.5 + 0.32 * Math.sin(u * Math.PI * 2 * 9) * (0.75 + 0.25 * Math.sin(u * 17)),
    annual: (u) => {
      let v = 0.02;
      for (const c of [0.15, 0.5, 0.85]) v = Math.max(v, 1 - Math.abs(u - c) / 0.022);
      return v;
    },
    average: (u) => 0.45 + 0.12 * Math.sin(u * 5.2 + 0.4) + 0.06 * Math.sin(u * 11),
    jcurve: (u) => (u < 0.35 ? 0.55 - 0.4 * Math.sin((u / 0.35) * (Math.PI / 2)) : 0.15 + 0.85 * Math.pow((u - 0.35) / 0.65, 1.6)),
    rise: (u) => 0.1 + 0.8 * Math.pow(u, 1.4),
    fall: (u) => 0.9 - 0.8 * Math.pow(u, 1.4),
    flat: () => 0.5,
  };
  // kind: a SIGNALS key or a function u (0..1) -> v (0 = bottom, 1 = top)
  function signal(s, kind, o) {
    const { x, y, w, h, color = C.accent2, width = 4, name = "!!signal", dash, transparency } = o;
    const f = typeof kind === "function" ? kind : SIGNALS[kind];
    const points = [];
    for (let i = 0; i <= SIG_N; i++) {
      const u = i / SIG_N;
      points.push({ x: u * w, y: (1 - f(u)) * h });
    }
    s.addShape("custGeom", { x, y, w, h, points, line: { color, width, dashType: dash, transparency }, objectName: name });
  }

  // Any line Morph can reshape: pts is a list of {x, y} in inches inside the
  // box, resampled to a fixed count so two different paths still morph cleanly
  function path_(s, pts, o) {
    const { x, y, w, h, color = C.accent2, width = 4, name, dash, transparency } = o;
    const seg = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      seg.push(d);
      total += d;
    }
    const points = [];
    for (let k = 0; k <= SIG_N; k++) {
      let target = (k / SIG_N) * total;
      let i = 0;
      while (i < seg.length - 1 && target > seg[i]) target -= seg[i++];
      const f = seg[i] ? Math.min(1, target / seg[i]) : 0;
      points.push({ x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f });
    }
    s.addShape("custGeom", { x, y, w, h, points, line: { color, width, dashType: dash, transparency }, objectName: name });
  }

  // On/off switch; flip `on` between slides and Morph slides the knob
  function toggle(s, { x, y, w = 1.6, on = true, color = C.accent4, name = "toggle", label, labelW = 2.5 }) {
    const h = w * 0.5;
    s.addShape("roundRect", { x, y, w, h, rectRadius: h / 2, fill: { color: on ? color : C.track }, line: { type: "none" }, objectName: `${name}` });
    const k = h * 0.8;
    s.addShape("ellipse", { x: on ? x + w - k - h * 0.1 : x + h * 0.1, y: y + h * 0.1, w: k, h: k, fill: { color: C.white }, line: { type: "none" }, shadow: shadow({ blur: 6, offset: 2 }), objectName: `${name}-knob` });
    if (label) text(s, label, { x: x + w + 0.2, y, w: labelW, h, fontSize: 16, bold: true, color: ink(s, "ink"), valign: "middle", objectName: `${name}-l` });
  }

  // Horizontal bar chart from shapes, so bars morph between slides (change
  // values, keep names). rows: [{ label, value, display, color }]
  function bars(s, rows, { x, y, w, max, rowH = 0.9, gap = 0.5, labelW = 1.6, name = "bar" }) {
    const top = max ?? Math.max(...rows.map((r) => r.value));
    rows.forEach((r, i) => {
      const yy = y + i * (rowH + gap);
      const bw = Math.max(0.05, ((w - labelW - 1.6) * r.value) / top);
      const col = r.color || C.accents[i % C.accents.length];
      text(s, r.label, { x, y: yy, w: labelW - 0.2, h: rowH, fontSize: 16, bold: true, color: ink(s, "muted"), valign: "middle", objectName: `!!${name}-l-${i}` });
      s.addShape("roundRect", { x: x + labelW, y: yy, w: bw, h: rowH, rectRadius: 0.06, fill: { color: col }, line: { type: "none" }, objectName: `!!${name}-${i}` });
      text(s, r.display ?? String(r.value), { x: x + labelW + bw + 0.15, y: yy, w: 1.6, h: rowH, fontFace: HF, bold: true, heading: true, fontSize: 28, color: col, valign: "middle", objectName: `!!${name}-v-${i}` });
    });
  }

  // ---------- icons ----------
  const iconCache = {};
  // Remix icon name from react-icons/ri, e.g. "RiTeamLine"
  async function icon(name, color) {
    const key = name + color;
    if (!iconCache[key]) {
      const React = dep("react");
      const { renderToStaticMarkup } = dep("react-dom/server");
      const ri = dep("react-icons/ri");
      const sharp = dep("sharp");
      if (!ri[name]) throw new Error(`Unknown Remix icon ${name}`);
      const svg = renderToStaticMarkup(React.createElement(ri[name], { size: 256 })).replace(/currentColor/g, "#" + color);
      const buf = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
      iconCache[key] = "image/png;base64," + buf.toString("base64");
    }
    return iconCache[key];
  }
  async function iconImage(s, name, color, o) {
    s.addImage({ data: await icon(name, color), ...o });
  }
  // Coloured circle with an icon centred in it (white, or dark on a pale fill)
  async function iconCircle(s, o) {
    const { x, y, d, color = C.accent1, ic, name, ratio = 0.5 } = o;
    const iconColor = o.iconColor || (contrast(color, "FFFFFF") >= 2.6 ? C.white : C.text);
    circle(s, { x, y, d, color, name });
    const id = d * ratio;
    s.addImage({ data: await icon(ic, iconColor), x: x + (d - id) / 2, y: y + (d - id) / 2, w: id, h: id, objectName: name + "-ic" });
  }

  // A labelled source as a tall tile or a compact chip. Same names in both
  // layouts, so Morph turns a row of tiles into chips or an orbit.
  // src: { key, label, logo: path, logoRatio } or { key, label, icon, color }
  async function tile(s, src, { x, y, layout = "tile" }) {
    const n = `!!src-${src.key}`;
    const isTile = layout === "tile";
    const w = isTile ? 2.6 : 2.75;
    const h = isTile ? 2.5 : 0.8;
    card(s, { x, y, w, h, name: n });
    const icW = isTile ? 1.7 : 0.75;
    const icH = isTile ? (src.logo ? 0.96 : 0.9) : src.logo ? 0.42 : 0.4;
    const icX = isTile ? x + (w - icW) / 2 : x + 0.15;
    const icY = isTile ? y + 0.35 : y + (h - icH) / 2;
    if (src.logo) {
      s.addImage({ path: src.logo, x: icX, y: icY, w: icW, h: icH, objectName: n + "-ic", sizing: { type: "contain", w: icW, h: icH } });
    } else {
      s.addImage({ data: await icon(src.icon, src.color || C.accent1), x: icX + (icW - icH) / 2, y: icY, w: icH, h: icH, objectName: n + "-ic" });
    }
    text(s, src.label, {
      x: isTile ? x + 0.15 : x + 0.95, y: isTile ? y + 1.55 : y, w: isTile ? w - 0.3 : w - 1.05, h: isTile ? 0.8 : h,
      fontSize: isTile ? 19 : 14, bold: true, color: C.ink, align: isTile ? "center" : "left", valign: isTile ? "top" : "middle",
      objectName: n + "-tx",
    });
  }
  const tileNames = (key) => [`!!src-${key}`, `!!src-${key}-ic`, `!!src-${key}-tx`];

  // ---------- devices ----------
  // Screenshots scroll by changing scrollY between two slides: Morph animates
  // the crop. imgW/imgH are the screenshot's pixel size.
  function laptop(s, file, imgW, imgH, { x = 5.25, y = 1.15, w = 7.3, h = 4.6, scrollY = 0, name = "lap" } = {}) {
    const bez = 0.2;
    s.addShape("roundRect", { x, y, w, h, rectRadius: 0.18, fill: { color: C.device }, line: { type: "none" }, shadow: shadow({ blur: 24, offset: 8, opacity: 0.22 }), objectName: `!!${name}-lid` });
    const sw = w - bez * 2;
    const sh = h - bez * 2;
    const full = (sw * imgH) / imgW;
    s.addImage({ path: file, x: x + bez, y: y + bez, w: sw, h: full, sizing: { type: "crop", x: 0, y: Math.min(scrollY, full - sh), w: sw, h: sh }, objectName: `!!${name}-screen` });
    s.addShape("roundRect", { x: x - 0.55, y: y + h, w: w + 1.1, h: 0.24, rectRadius: 0.1, fill: { color: mix(C.device, "FFFFFF", 0.6) }, line: { type: "none" }, objectName: `!!${name}-base` });
  }
  function phone(s, file, imgW, imgH, { x, y, w = 2.45, h = 5.25, scrollY = 0, name = "phone" }) {
    const b = 0.12;
    s.addShape("roundRect", { x, y, w, h, rectRadius: 0.32, fill: { color: C.device }, line: { type: "none" }, shadow: shadow({ blur: 20, offset: 6, opacity: 0.25 }), objectName: `!!${name}` });
    const sw = w - b * 2;
    const sh = h - 0.6;
    const full = (sw * imgH) / imgW;
    s.addImage({ path: file, x: x + b, y: y + 0.3, w: sw, h: full, sizing: { type: "crop", x: 0, y: Math.min(scrollY, full - sh), w: sw, h: sh }, objectName: `!!${name}-screen` });
  }
  // Returns the frame's total height
  function browser(s, file, imgW, imgH, { x, y, w, name = "browser" }) {
    const bar = 0.32;
    const ih = (w * imgH) / imgW;
    s.addShape("roundRect", { x, y, w, h: ih + bar, rectRadius: 0.1, fill: { color: C.card }, line: { type: "none" }, shadow: shadow(), objectName: `!!${name}` });
    [C.accent1, C.accent3, C.accent4].forEach((c, k) => circle(s, { x: x + 0.14 + k * 0.2, y: y + 0.1, d: 0.12, color: c, name: `!!${name}-dot-${k}` }));
    s.addImage({ path: file, x, y: y + bar, w, h: ih, objectName: `!!${name}-screen` });
    return ih + bar;
  }

  // ---------- diagrams ----------
  // Year dial of 12 month arcs. highlight: { [monthIndex]: colour }; focus:
  // list of month indices to pop out (others highlighted fade back)
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function dial(s, { cx, cy, r, highlight = {}, focus = [], labels = MONTHS }) {
    labels.forEach((m, i) => {
      const hl = highlight[i];
      const popped = focus.includes(i);
      const dimmed = focus.length && hl && !popped;
      const rr = popped ? r + 0.3 : r;
      s.addShape("blockArc", {
        x: cx - rr, y: cy - rr, w: rr * 2, h: rr * 2,
        angleRange: [(270 + i * 30 + 1.5) % 360, (270 + (i + 1) * 30 - 1.5) % 360],
        arcThicknessRatio: 0.22 * (r / rr),
        fill: { color: hl || (darkSlide(s) ? mix(C.dark, C.onDark, 0.25) : C.track), transparency: dimmed ? 55 : 0 },
        line: { type: "none" },
        objectName: `!!month-${i}`,
      });
      const a = ((i * 30 + 15 - 90) * Math.PI) / 180;
      const lr = r + 0.62;
      text(s, m, {
        x: cx + lr * Math.cos(a) - 0.45, y: cy + lr * Math.sin(a) - 0.17, w: 0.9, h: 0.34, fontSize: Math.max(13, MIN_TEXT),
        bold: !!hl, color: hl ? ink(s, "ink") : ink(s, "muted"), align: "center", objectName: `!!month-l-${i}`,
      });
    });
  }

  // Horizontal process of icon circles joined by arrows; returns per-step
  // shape names so you can build steps on click
  async function flow(s, steps, { y = 2.6, d = 1.6, labelW = 2.8, x0 = MARGIN + 1.25, x1 = W - MARGIN - 1.25, prefix = "st" } = {}) {
    const gap = steps.length > 1 ? (x1 - x0) / (steps.length - 1) : 0;
    const names = [];
    for (const [i, st] of steps.entries()) {
      const cx = x0 + i * gap;
      await iconCircle(s, { x: cx - d / 2, y, d, color: st.color || C.accents[i % C.accents.length], ic: st.icon, name: `${prefix}-${i}` });
      text(s, st.label, { x: cx - labelW / 2, y: y + d + 0.3, w: labelW, h: 1.0, fontFace: HF, bold: true, heading: true, fontSize: 24, align: "center", objectName: `${prefix}-${i}-t` });
      const group = [`${prefix}-${i}`, `${prefix}-${i}-ic`, `${prefix}-${i}-t`];
      if (i > 0) {
        s.addShape("line", { x: cx - gap + d / 2 + 0.2, y: y + d / 2, w: gap - d - 0.4, h: 0, line: { color: darkSlide(s) ? C.onDarkMuted : C.rule, width: 3, endArrowType: "triangle" }, objectName: `${prefix}-ar-${i}` });
        group.push(`${prefix}-ar-${i}`);
      }
      names.push(group);
    }
    return names;
  }

  // Big number with a label: the Presentation Zen stat slide
  function bigNumber(s, value, label, { x = MARGIN, y = 1.55, w = 5.5, color = C.accent1, size = 220 } = {}) {
    text(s, value, { x, y, w, h: 3.2, fontFace: HF, bold: true, heading: true, fontSize: size, color, objectName: "!!big" });
    text(s, label, { x: x + 0.1, y: y + 3.3, w, h: 0.9, fontSize: 22, bold: true, color: ink(s, "ink"), objectName: "!!big-label" });
  }

  // ---------- copy check ----------
  // Warns about the theme's copy rules and minimum sizes. It never edits copy.
  function checkCopy() {
    const rules = T.copy || {};
    const warn = [];
    const banned = (rules.bannedWords || []).map((w) => [w, new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i")]);
    const bannedChars = rules.bannedCharacters || [];
    for (const { slide: n, str, size, head: isHead } of copyLog) {
      const where = `slide ${n}: "${str.length > 48 ? str.slice(0, 45) + "…" : str}"`;
      if (size < MIN_TEXT) warn.push(`${where} is ${size}pt; the theme's minimum is ${MIN_TEXT}pt`);
      if (isHead && size < MIN_HEAD) warn.push(`${where} is a ${size}pt headline; the theme's minimum is ${MIN_HEAD}pt`);
      for (const [w, re] of banned) if (re.test(str)) warn.push(`${where} uses the banned word "${w}"`);
      for (const ch of bannedChars) if (str.includes(ch)) warn.push(`${where} contains "${ch}", which the theme bans`);
      if (isHead && rules.headlineFullStop === false && /[^.]\.$/.test(str.trim()) && !/\.\s+\S/.test(str.trim())) warn.push(`${where}: headlines take no full stop`);
      if (isHead && rules.case === "sentence") {
        const words = str.split(/\s+/).map((w) => w.replace(/[^A-Za-z]/g, "")).filter((w) => w.length >= 4);
        const caps = words.slice(1).filter((w) => /^[A-Z][a-z]/.test(w)).length;
        if (words.length >= 3 && caps >= Math.ceil((words.length - 1) * 0.6)) warn.push(`${where} looks like Title Case; the theme wants sentence case`);
      }
    }
    for (const w of [...new Set(warn)]) console.warn(`copy: ${w}`);
  }

  // ---------- write ----------
  async function write(out) {
    pres._slides.forEach((s, i) => s.addNotes(notesFor(meta[i], i)));
    fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    await pres.writeFile({ fileName: out });
    const kfx = await postProcess(out, meta, morphMs);
    checkCopy();
    console.log(`wrote ${out} (${meta.length} slides, theme "${T.name || "unnamed"}")`);
    const matches = meta.map((m, i) => (m.match ? { slide: i + 1, mode: m.match } : null)).filter(Boolean);
    if (keynote || kfx.length || matches.length) {
      // Keynote sidecar: notes worded for Keynote, effect swaps, matches
      const perClick = meta.map(() => []);
      for (const k of kfx) {
        const list = (perClick[k.slide - 1][k.click] = perClick[k.slide - 1][k.click] || []);
        const label = k.tab === "Build Out" ? `build-out ${k.effect}` : k.effect;
        if (!list.includes(label)) list.push(label);
      }
      const side = out.replace(/\.pptx$/i, "") + ".keynote.json";
      const notes = meta.map((m, i) => notesFor(m, i, perClick[i]));
      fs.writeFileSync(side, JSON.stringify({ pptx: path.basename(out), slides: meta.length, morphMs, notes, kfx, match: matches }, null, 1));
      console.log(`wrote ${side} (${kfx.length} Keynote effects, ${matches.length} Magic Move matches)`);
    }
  }

  return {
    pres, story, theme: T, C, W, H, MARGIN, HF, BF, fonts, isDark: (c) => isDark(c), contrast, ink,
    slide, builds, addToBuild, text, head, statement, kicker, circle, pill, card, badge, BADGE_HEAD, logo, image, photo,
    signal, SIGNALS, path: path_, toggle, bars, icon, iconImage, iconCircle, tile, tileNames, laptop, phone, browser, dial, MONTHS, flow, bigNumber, shadow,
    fadePhoto: (input, output, o = {}) => fadePhoto(input, output, { color: "#" + C.bg, ...o }),
    write,
  };
}

// ---------- Morph transitions and click builds (OOXML post-process) ----------
function morphXml(ms) {
  return (
    '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">' +
    '<mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">' +
    `<p:transition xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" spd="slow" p14:dur="${ms}"><p159:morph option="byObject"/></p:transition>` +
    '</mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>'
  );
}

// Animation effects for click builds. Entrances unless noted.
//   fade      gentle default; anything that should simply appear
//   zoom      grows from its centre with a fade; icons, circles, big numbers
//   rise      floats up a little while fading in; text lines, cards, list items
//   wipe-left / wipe-right / wipe-up / wipe-down   reveals in a direction;
//             lines, arrows, bars, timelines (reads as "drawing")
//   appear    instant; when timing must land exactly on a word
//   pulse     emphasis: a quick grow-and-return on something already visible
//   out       exit: fades the shape away (e.g. to declutter before the next idea)
const EFFECTS = {
  fade: { id: 10, cls: "entr", sub: 0 },
  zoom: { id: 53, cls: "entr", sub: 16 },
  rise: { id: 42, cls: "entr", sub: 0 },
  "wipe-left": { id: 22, cls: "entr", sub: 8, dir: "left" },
  "wipe-right": { id: 22, cls: "entr", sub: 2, dir: "right" },
  "wipe-up": { id: 22, cls: "entr", sub: 1, dir: "up" },
  "wipe-down": { id: 22, cls: "entr", sub: 4, dir: "down" },
  appear: { id: 1, cls: "entr", sub: 0 },
  pulse: { id: 26, cls: "emph", sub: 0 },
  out: { id: 10, cls: "exit", sub: 0 },
};
const DEFAULT_DUR = { fade: 500, zoom: 500, rise: 600, appear: 1, pulse: 300, out: 400, wipe: 600 };

function effectBody(fx, spid, dur, nextId) {
  const tgt = `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>`;
  const vis = (val) =>
    `<p:set><p:cBhvr><p:cTn id="${nextId()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="${val === "hidden" ? dur - 1 : 0}"/></p:stCondLst></p:cTn>${tgt}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="${val}"/></p:to></p:set>`;
  const fadeIn = `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${nextId()}" dur="${dur}"/>${tgt}</p:cBhvr></p:animEffect>`;
  const prop = (attr, from, to) =>
    `<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="${nextId()}" dur="${dur}" fill="hold"/>${tgt}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:strVal val="${from}"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="${to}"/></p:val></p:tav></p:tavLst></p:anim>`;
  const e = EFFECTS[fx];
  if (fx === "appear") return vis("visible");
  if (fx === "fade") return vis("visible") + fadeIn;
  if (fx === "zoom") return vis("visible") + prop("ppt_w", "0", "#ppt_w") + prop("ppt_h", "0", "#ppt_h") + fadeIn;
  if (fx === "rise") return vis("visible") + fadeIn + prop("ppt_x", "#ppt_x", "#ppt_x") + prop("ppt_y", "#ppt_y+0.06", "#ppt_y");
  if (e.dir) return vis("visible") + `<p:animEffect transition="in" filter="wipe(${e.dir})"><p:cBhvr><p:cTn id="${nextId()}" dur="${dur}"/>${tgt}</p:cBhvr></p:animEffect>`;
  if (fx === "pulse")
    return `<p:animScale><p:cBhvr><p:cTn id="${nextId()}" dur="${dur}" autoRev="1" fill="hold"/>${tgt}</p:cBhvr><p:by x="108000" y="108000"/></p:animScale>`;
  if (fx === "out") return `<p:animEffect transition="out" filter="fade"><p:cBhvr><p:cTn id="${nextId()}" dur="${dur}"/>${tgt}</p:cBhvr></p:animEffect>` + vis("hidden");
  throw new Error(`unknown effect ${fx}`);
}

// groups: one entry per click; items: { spid, fx, after, delay, dur }.
// Items start with the click, plus their delay (ms). after: true starts an
// item when everything before it has finished, so one click can play a short
// sequence; later items' delays then count from that point.
function timingXml(groups) {
  let id = 2;
  const nextId = () => ++id;
  const clicks = groups
    .map((items) => {
      // anchor: start of the click or of the latest after-item; plain items
      // start at anchor + delay, so staggered delays sweep instead of crawl
      let anchor = 0;
      let prevEnd = 0;
      const pars = items
        .map((it, k) => {
          const fx = it.fx || "fade";
          if (!EFFECTS[fx]) throw new Error(`unknown effect "${fx}"`);
          const dur = it.dur ?? DEFAULT_DUR[fx] ?? DEFAULT_DUR.wipe;
          if (it.after) anchor = prevEnd;
          const start = anchor + (it.delay || 0);
          prevEnd = Math.max(prevEnd, start + dur);
          const e = EFFECTS[fx];
          const node = k === 0 ? "clickEffect" : it.after ? "afterEffect" : "withEffect";
          const outerId = nextId();
          const effId = nextId();
          return (
            `<p:par><p:cTn id="${outerId}" fill="hold"><p:stCondLst><p:cond delay="${start}"/></p:stCondLst><p:childTnLst>` +
            `<p:par><p:cTn id="${effId}" presetID="${e.id}" presetClass="${e.cls}" presetSubtype="${e.sub}" fill="hold" nodeType="${node}">` +
            `<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${effectBody(fx, it.spid, dur, nextId)}</p:childTnLst></p:cTn></p:par>` +
            "</p:childTnLst></p:cTn></p:par>"
          );
        })
        .join("");
      return `<p:par><p:cTn id="${nextId()}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>${pars}</p:childTnLst></p:cTn></p:par>`;
    })
    .join("");
  const bld = [...new Set(groups.flat().filter((it) => EFFECTS[it.fx || "fade"].cls !== "emph").map((it) => it.spid))]
    .map((spid) => `<p:bldP spid="${spid}" grpId="0"/>`)
    .join("");
  return (
    '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>' +
    `<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${clicks}</p:childTnLst></p:cTn>` +
    '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>' +
    '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>' +
    `</p:childTnLst></p:cTn></p:par></p:tnLst>${bld ? `<p:bldLst>${bld}</p:bldLst>` : ""}</p:timing>`
  );
}

async function postProcess(file, meta, ms) {
  const JSZip = dep("jszip");
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  let prevNames = new Set();
  const kfx = [];
  for (let i = 0; i < meta.length; i++) {
    const p = `ppt/slides/slide${i + 1}.xml`;
    let xml = await zip.file(p).async("string");
    const ids = {};
    const dupes = new Set();
    for (const m of xml.matchAll(/<p:cNvPr id="(\d+)" name="([^"]*)"/g)) {
      if (ids[m[2]] && m[2].startsWith("!!")) dupes.add(m[2]);
      ids[m[2]] = m[1];
    }
    if (dupes.size) console.warn(`slide ${i + 1}: duplicate Morph names ${[...dupes].join(", ")} (Morph will pair them unpredictably)`);
    // "name*" expands to name and every shape named name-<suffix> (icons,
    // labels), in slide order
    const expand = (it) => {
      if (!it.n.endsWith("*")) {
        if (!ids[it.n]) throw new Error(`slide ${i + 1}: no shape named "${it.n}" for a click build`);
        return [{ ...it, spid: ids[it.n] }];
      }
      const base = it.n.slice(0, -1);
      const hits = Object.keys(ids).filter((n) => n === base || n.startsWith(base + "-"));
      if (!hits.length) throw new Error(`slide ${i + 1}: no shapes match "${it.n}"`);
      return hits.map((n, k) => ({ ...it, n, spid: ids[n], after: k === 0 ? it.after : false }));
    };
    const groups = meta[i].builds.filter((g) => g.length).map((g) => g.flatMap(expand));
    // Entrance builds hide a shape until clicked, which breaks a Morph pairing
    // with the same !!name on the previous slide
    for (const it of groups.flat()) {
      const fx = EFFECTS[it.fx || "fade"];
      if (fx.cls === "entr" && it.n.startsWith("!!") && prevNames.has(it.n)) {
        console.warn(`slide ${i + 1}: "${it.n}" is Morph-paired with slide ${i} but also has an entrance build; it will pop instead of morph. Rename it or drop the build.`);
      }
    }
    prevNames = new Set(Object.keys(ids));
    groups.forEach((g, click) => {
      for (const it of g) {
        if (!it.kfx) continue;
        const cls = EFFECTS[it.fx || "fade"].cls;
        kfx.push({ slide: i + 1, click, name: it.n, effect: it.kfx, tab: cls === "exit" ? "Build Out" : cls === "emph" ? "Action" : "Build In" });
      }
    });
    const timing = groups.length ? timingXml(groups) : "";
    xml = xml.replace("</p:clrMapOvr></p:sld>", `</p:clrMapOvr>${morphXml(ms)}${timing}</p:sld>`);
    zip.file(p, xml);
  }
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  return kfx;
}

// Pre-fade one side of a photo toward a theme colour so text over it reads.
// Defaults to the current theme's C.bg; pass C.dark for white text.
// side: "left" | "right"; returns the output path
async function fadePhoto(input, output, { color = "#" + C.bg, side = "left", strength = 0.95 } = {}) {
  const sharp = dep("sharp");
  const img = sharp(input);
  const { width, height } = await img.metadata();
  const [x1, x2] = side === "left" ? [0, 1] : [1, 0];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="g" x1="${x1}" x2="${x2}"><stop offset="0" stop-color="${color}" stop-opacity="${strength}"/><stop offset="0.42" stop-color="${color}" stop-opacity="${strength * 0.9}"/><stop offset="0.68" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  await img.composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 88 }).toFile(output);
  return output;
}

module.exports = { createDeck, loadTheme, paletteOf, faceFor, parseNarration, fadePhoto, stamp, EFFECTS, W, H, C, contrast, isDark };
// Live values from the most recent createDeck (defaults before it)
Object.defineProperty(module.exports, "MARGIN", { enumerable: true, get: () => MARGIN });
Object.defineProperty(module.exports, "HF", { enumerable: true, get: () => FONTS.HF });
Object.defineProperty(module.exports, "BF", { enumerable: true, get: () => FONTS.BF });

if (require.main === module && process.argv[2] === "cues") {
  const { timed, cues } = parseNarration(process.argv[3]);
  for (const [i, c] of cues.entries()) console.log(`${timed ? stamp(c.t) + " (" + c.t.toFixed(1) + "s)" : "#" + i}  ${c.text}`);
}
// Print a theme as the deck will see it, with contrast checks for the pairs
// that carry text
if (require.main === module && process.argv[2] === "theme") {
  const t = loadTheme(process.argv[3]);
  const p = paletteOf(t);
  console.log(`theme: ${t.name || "unnamed"}${process.argv[3] ? "" : " (no path given: ./theme.json, ../theme.json or the default)"}`);
  for (const [k, v] of Object.entries(p)) if (k !== "accents") console.log(`  C.${k.padEnd(12)} #${v}`);
  const hf = faceFor(t.fonts.heading, t.fonts.heading.weight);
  console.log(`  heading   ${t.fonts.heading.family} ${t.fonts.heading.weight} -> fontFace "${hf.fontFace}"${hf.bold ? " bold" : ""}`);
  for (const w of t.fonts.body.weights) {
    const f = faceFor(t.fonts.body, w);
    console.log(`  body      ${t.fonts.body.family} ${w} -> fontFace "${f.fontFace}"${f.bold ? " bold" : ""}`);
  }
  console.log(`  logo      ${t.logo ? `${t.logo.path} on ${t.logo.on.join(", ")}${t.logo.darkPath ? ` (dark: ${t.logo.darkPath})` : ""}` : "none"}`);
  console.log(`  sizes     text >= ${t.sizes.minText}pt, headlines >= ${t.sizes.minHeadline}pt, margin ${t.sizes.margin}in`);
  const pairs = [["text", "bg"], ["muted", "bg"], ["text", "bgAlt"], ["onDark", "dark"], ["onDarkMuted", "dark"], ...p.accents.map((_, i) => [`accent${i + 1}`, "bg"])];
  for (const [a, b] of pairs) {
    const r = contrast(p[a], p[b]);
    const note = r >= 4.5 ? "ok for any text" : r >= 3 ? "large text and shapes only" : "shapes only, never text";
    console.log(`  contrast  ${a} on ${b}: ${r.toFixed(1)} (${note})`);
  }
}
