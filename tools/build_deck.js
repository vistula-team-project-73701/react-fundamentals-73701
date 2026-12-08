// Builds presentation.pptx from content.js (pptxgenjs, structured deck).
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");
const slides = require("./content.js");
const TEAM = require("./team.js");

const HEX = {
  ink: "151A24", dark: "1B2433", amber: "F2A541", teal: "1689AD", red: "D9534F",
  slate: "5B7FA3", violet: "8562B5", tint: "EEF3F5", gray: "5E6E78", line: "D5DEE3", white: "FFFFFF",
};
const THEME = {
  name: "React Fundamentals",
  headFontFace: "Arial", bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.ink, lt1: HEX.white, dk2: HEX.dark, lt2: HEX.tint,
    accent1: HEX.amber, accent2: HEX.teal, accent3: HEX.red, accent4: HEX.slate,
    accent5: HEX.violet, accent6: HEX.gray, hlink: "1F7A9C", folHlink: HEX.violet,
  },
};
const MONO = "Courier New";
const METHOD = { GET: HEX.teal, POST: HEX.amber, PUT: HEX.slate, PATCH: HEX.violet, DELETE: HEX.red, HEAD: HEX.gray };
const famColor = (c) => ({ "1": HEX.gray, "2": HEX.teal, "3": HEX.slate, "4": HEX.amber, "5": HEX.red })[String(c)[0]];

const W = 13.333, M = 0.6, CW = W - 2 * M, TOP = 1.5;

async function icon(Comp, color = "#FFFFFF") {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color, size: 256 }));
  const png = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = TEAM.title;
  pres.author = TEAM.members.map((m) => m.name).join(", ");
  pres.subject = "Team Project IT – Topic " + TEAM.topicId;
  const C = pres.SchemeColor;

  // ── layouts ───────────────────────────────────
  pres.defineSlideMaster({
    title: "DARK_TITLE", background: { color: HEX.dark },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 2.1, w: CW, h: 1.4, fontSize: 54, bold: true, color: C.background1, fontFace: "Arial", valign: "bottom", align: "left", margin: 0 }, text: "" } }],
  });
  pres.defineSlideMaster({
    title: "SECTION", background: { color: HEX.dark },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 2.9, w: CW, h: 1.3, fontSize: 54, bold: true, color: C.background1, fontFace: "Arial", valign: "middle", align: "left", margin: 0 }, text: "" } }],
    slideNumber: { x: W - 1.1, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: "A9BAC4", align: "right" },
  });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: HEX.white },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.4, w: CW, h: 0.85, fontSize: 34, bold: true, color: C.text1, fontFace: "Arial", valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: TEAM.title + "  ·  " + TEAM.topicId, options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: HEX.gray, margin: 0 } } },
    ],
    slideNumber: { x: W - 1.1, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: HEX.gray, align: "right" },
  });

  // ── helpers ───────────────────────────────────
  const txt = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontSize: 15, color: C.text1, valign: "top" }, o));
  const card = (s, x, y, w, h, fill = HEX.tint, name) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: fill }, objectName: name });
  const pill = (s, x, y, w, h, label, color, fs = 13) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: h / 2, fill: { color }, line: { color } });
    txt(s, label, { x, y, w, h, fontSize: fs, bold: true, color: HEX.white, align: "center", valign: "middle", fontFace: MONO });
  };
  const codeBox = (s, x, y, w, h, code, fsMax = 18) => {
    const ls = code.split("\n"), maxLen = Math.max(...ls.map((l) => l.length));
    const fs = Math.floor(Math.min(fsMax, (w - 0.65) * 72 / (maxLen * 0.6), (h - 0.5) * 72 / (ls.length * 1.19)));
    card(s, x, y, w, h, HEX.ink, "code");
    txt(s, code, { x: x + 0.3, y: y + 0.25, w: w - 0.6, h: h - 0.5, fontFace: MONO, fontSize: fs, color: "E6EDF1", valign: "top", paraSpaceAfter: 0 });
  };
  const circleNum = (s, x, y, d, label, color) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color } });
    txt(s, label, { x, y, w: d, h: d, fontSize: 13, bold: true, color: HEX.white, align: "center", valign: "middle" });
  };
  const arrowR = (s, x, y, w, color = HEX.gray) => s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width: 2, endArrowType: "triangle" } });
  const arrowD = (s, x, y, h, color = HEX.gray) => s.addShape(pres.shapes.LINE, { x, y, w: 0, h, line: { color, width: 2, endArrowType: "triangle" } });
  const headed = (s, x, y, w, h, head, body, fsH = 16, fsB = 14) =>
    txt(s, [{ text: head, options: { bold: true, fontSize: fsH, breakLine: true } }, { text: body, options: { fontSize: fsB, color: HEX.gray } }], { x, y, w, h, paraSpaceAfter: 3 });

  const ICONS = {
    https: await icon(fa.FaLock), validate: await icon(fa.FaClipboardCheck), auth: await icon(fa.FaUserShield),
    secret: await icon(fa.FaKey), cors: await icon(fa.FaGlobe), sql: await icon(fa.FaDatabase),
    devtools: await icon(fa.FaChrome), terminal: await icon(fa.FaTerminal), postman: await icon(fa.FaFolderOpen), ci: await icon(fa.FaRobot),
    text: await icon(fa.FaFileLines), stateless: await icon(fa.FaArrowsRotate), layers: await icon(fa.FaLayerGroup), std: await icon(fa.FaBook),
    http: await icon(fa.FaRightLeft), rest: await icon(fa.FaSitemap), json: await icon(fa.FaCode),
    check: await icon(fa.FaCheck), xmark: await icon(fa.FaXmark),
  };
  const iconCircle = (s, x, y, d, data, color) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color } });
    s.addImage({ data, x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
  };

  // ── renderers ────────────────────────────────
  const R = {};
  R.title = (s, d) => {
    txt(s, (TEAM.course + "  ·  Topic " + TEAM.topicId).toUpperCase(), { x: M, y: 0.7, w: CW, h: 0.4, fontSize: 14, bold: true, color: HEX.amber, charSpacing: 2 });
    s.addText(d.title, { placeholder: "title" });
    txt(s, d.subtitle, { x: M, y: 3.6, w: CW, h: 0.6, fontSize: 24, color: "BFD3DC" });
    txt(s, TEAM.tagline, { x: M, y: 4.35, w: CW, h: 0.4, fontSize: 16, fontFace: MONO, color: HEX.teal });
    TEAM.members.forEach((m, i) => {
      const x = M + i * 4.2;
      card(s, x, 5.3, 3.9, 1.25, "1C3B4D", "author" + i);
      txt(s, [{ text: "Student ID: " + m.id, options: { bold: true, fontSize: 20, color: HEX.white, breakLine: true } },
        { text: m.role, options: { fontSize: 14, color: "BFD3DC" } }],
        { x: x + 0.25, y: 5.45, w: 3.5, h: 1.0, valign: "middle" });
    });
    txt(s, TEAM.date, { x: W - M - 3, y: 6.1, w: 3, h: 0.4, fontSize: 14, color: "BFD3DC", align: "right" });
  };
  R.section = (s, d) => {
    txt(s, d.num.toUpperCase(), { x: M, y: 2.3, w: CW, h: 0.5, fontSize: 18, bold: true, color: HEX.amber, charSpacing: 3 });
    s.addText(d.title, { placeholder: "title" });
    txt(s, d.subtitle, { x: M, y: 4.25, w: CW, h: 0.6, fontSize: 24, color: "BFD3DC" });
  };
  R.end = (s, d) => {
    s.addText(d.title, { placeholder: "title" });
    txt(s, d.subtitle, { x: M, y: 3.6, w: CW, h: 0.6, fontSize: 28, color: HEX.amber });
    txt(s, TEAM.endline, { x: M, y: 4.4, w: CW, h: 0.4, fontSize: 16, fontFace: MONO, color: HEX.teal });
    txt(s, "Student IDs: " + TEAM.members.map((m) => m.id).join("   ·   "), { x: M, y: 5.6, w: CW, h: 0.4, fontSize: 16, color: "BFD3DC" });
    txt(s, "Slides, notes and recording: see README.md in the GitHub repository", { x: M, y: 6.05, w: CW, h: 0.4, fontSize: 14, color: "8FA6B2" });
  };
  R.agenda = (s, d) => {
    const cw = 3.55, ch = 1.45;
    d.items.forEach((it, i) => {
      const x = M + (i % 2) * (cw + 0.3), y = TOP + Math.floor(i / 2) * (ch + 0.3);
      card(s, x, y, cw, ch, HEX.tint, "agenda" + i);
      txt(s, it.n, { x: x + 0.25, y: y + 0.2, w: 0.9, h: 0.6, fontSize: 28, bold: true, color: C.accent1, fontFace: "Arial" });
      headed(s, x + 1.05, y + 0.22, cw - 1.25, ch - 0.4, it.t, it.d, 16, 13);
    });
    const px = M + 2 * cw + 0.9, pw = W - M - px;
    card(s, px, TOP, pw, 3 * ch + 0.6, HEX.dark, "objectives");
    txt(s, "After this talk you can…", { x: px + 0.35, y: TOP + 0.3, w: pw - 0.7, h: 0.5, fontSize: 18, bold: true, color: HEX.amber });
    d.objectives.forEach((o, i) => {
      const y = TOP + 1.0 + i * 0.8;
      iconCircle(s, px + 0.35, y + 0.03, 0.38, ICONS.check, HEX.teal);
      txt(s, o, { x: px + 0.95, y, w: pw - 1.3, h: 0.7, fontSize: 15, color: HEX.white });
    });
  };
  R.flow = (s, d) => {
    const n = d.flow.length, bw = 2.05, gap = (CW - n * bw) / (n - 1);
    d.flow.forEach((f, i) => {
      const x = M + i * (bw + gap), dark = i % 2 === 0;
      card(s, x, TOP + 0.1, bw, 1.0, dark ? HEX.dark : (i === 1 ? HEX.amber : HEX.teal), "flow" + i);
      txt(s, f, { x, y: TOP + 0.1, w: bw, h: 1.0, fontSize: 18, bold: true, color: HEX.white, align: "center", valign: "middle" });
      txt(s, d.flowSub[i], { x: x - 0.05, y: TOP + 1.2, w: bw + 0.1, h: 0.6, fontSize: 13, color: HEX.gray, align: "center" });
      if (i < n - 1) arrowR(s, x + bw + 0.05, TOP + 0.6, gap - 0.1);
    });
    d.points.forEach((p, i) => {
      const w = (CW - 0.6) / 3, x = M + i * (w + 0.3);
      card(s, x, 4.0, w, 2.5, HEX.tint, "point" + i);
      circleNum(s, x + 0.3, 4.3, 0.5, String(i + 1), HEX.dark);
      headed(s, x + 0.3, 5.0, w - 0.6, 1.4, p.h, p.t, 17, 14);
    });
  };
  R.url = (s, d) => {
    const colors = [HEX.teal, HEX.gray, HEX.dark, HEX.slate, HEX.amber, HEX.violet, HEX.red];
    const widths = d.url.map((u) => u.part.length);
    const unit = CW / widths.reduce((a, b) => a + b, 0);
    let x = M;
    d.url.forEach((u, i) => {
      const w = u.part.length * unit;
      if (u.label) s.addShape(pres.shapes.RECTANGLE, { x, y: TOP + 0.15, w, h: 0.75, fill: { color: colors[i], transparency: 85 }, line: { color: colors[i], width: 1 } });
      txt(s, u.part, { x, y: TOP + 0.15, w, h: 0.75, fontSize: 18, bold: true, fontFace: MONO, color: u.label ? colors[i] : HEX.gray, align: "center", valign: "middle", fit: "none" });
      if (u.label) txt(s, u.label, { x, y: TOP + 1.0, w, h: 0.35, fontSize: 13, color: colors[i], bold: true, align: "center" });
      x += w;
    });
    const pc = [0, 2, 4, 5, 6];
    d.points.forEach((p, i) => {
      const w = (CW - 4 * 0.25) / 5, px = M + i * (w + 0.25);
      card(s, px, 3.35, w, 2.75, HEX.tint, "urlpt" + i);
      s.addShape(pres.shapes.OVAL, { x: px + 0.25, y: 3.6, w: 0.32, h: 0.32, fill: { color: colors[pc[i]] }, line: { color: colors[pc[i]] } });
      headed(s, px + 0.25, 4.1, w - 0.5, 1.9, p.h, p.t, 17, 15);
    });
  };
  R.cards = async (s, d) => {
    const ic = d.icons ? await Promise.all(d.icons.map((n) => icon(fa[n]))) : [ICONS.text, ICONS.stateless, ICONS.layers, ICONS.std];
    const col = [HEX.teal, HEX.amber, HEX.slate, HEX.violet];
    const w = (CW - 0.3) / 2, h = 2.1;
    d.cards.forEach((c, i) => {
      const x = M + (i % 2) * (w + 0.3), y = TOP + Math.floor(i / 2) * (h + 0.3);
      card(s, x, y, w, h, HEX.tint, "card" + i);
      iconCircle(s, x + 0.35, y + 0.4, 0.8, ic[i], col[i]);
      txt(s, c.tag, { x: x + 1.45, y: y + 0.35, w: 3, h: 0.3, fontSize: 11, bold: true, color: col[i], charSpacing: 2 });
      headed(s, x + 1.45, y + 0.7, w - 1.8, h - 0.9, c.h, c.t, 18, 15);
    });
    txt(s, d.footer, { x: M, y: 6.35, w: CW, h: 0.4, fontSize: 14, color: HEX.gray, fontFace: MONO, align: "center" });
  };
  R.code = (s, d) => {
    const cw = 7.9, h = 5.2;
    const lines = d.code.split("\n").length;
    codeBox(s, M, TOP, cw, h, d.code, 17);
    const px = M + cw + 0.45, pw = W - M - px, step = h / d.callouts.length;
    d.callouts.forEach((c, i) => {
      const y = TOP + i * step;
      circleNum(s, px, y + 0.05, 0.45, String(i + 1), HEX.amber);
      headed(s, px + 0.65, y, pw - 0.65, step - 0.1, c.h, c.t, 17, 15);
    });
  };
  R.methods = (s, d) => {
    const rh = 0.88;
    d.methods.forEach((m, i) => {
      const y = TOP + i * (rh + 0.12);
      card(s, M, y, CW, rh, HEX.tint, "method" + i);
      pill(s, M + 0.25, y + 0.2, 1.5, 0.48, m.m, METHOD[m.m], 15);
      txt(s, m.t, { x: M + 2.05, y, w: 5.6, h: rh, fontSize: 17, valign: "middle" });
      txt(s, m.e, { x: M + 7.8, y, w: CW - 8.0, h: rh, fontSize: 15, fontFace: MONO, color: HEX.gray, valign: "middle" });
    });
    txt(s, d.extra, { x: M, y: 6.45, w: CW, h: 0.35, fontSize: 14, color: HEX.gray, italic: true });
  };
  const table = (s, header, rows, y, colW, fs = 15, monoFirst = false) => {
    const head = header.map((h) => ({ text: h, options: { bold: true, color: HEX.white, fill: { color: HEX.dark }, fontSize: fs } }));
    const body = rows.map((r, ri) => r.map((c, ci) => {
      const o = { fontSize: fs, color: HEX.ink, fill: { color: ri % 2 ? HEX.white : HEX.tint } };
      if (METHOD[c]) Object.assign(o, { bold: true, color: METHOD[c], fontFace: MONO });
      if (/^\/api/.test(c)) o.fontFace = MONO;
      if (monoFirst && ci === 0) Object.assign(o, { fontFace: MONO, bold: true, color: HEX.teal });
      if (c === "Yes") Object.assign(o, { color: HEX.teal, bold: true });
      if (/^\d{3}/.test(c)) o.color = famColor(c);
      return { text: c, options: o };
    }));
    s.addTable([head, ...body], { x: M, y, w: CW, colW, rowH: 0.62, margin: [0.06, 0.15, 0.06, 0.15], border: { type: "solid", pt: 0.75, color: HEX.line }, valign: "middle", autoPage: false });
  };
  R.table = (s, d) => {
    const n = d.header.length;
    const colW = d.colW || [2.4, 2.6, 1.9, 2.6, 2.63];
    table(s, d.header, d.rows, TOP + 0.05, colW, 15, d.monoFirst);
    card(s, M, 6.0, CW, 0.7, HEX.dark, "note");
    txt(s, d.note, { x: M + 0.3, y: 6.0, w: CW - 0.6, h: 0.7, fontSize: 14, color: HEX.white, valign: "middle" });
  };
  R.codes = (s, d) => {
    const w = (CW - 4 * 0.25) / 5;
    d.families.forEach((f, i) => {
      const x = M + i * (w + 0.25), col = famColor(f.c);
      card(s, x, TOP + 0.1, w, 4.3, HEX.tint, "fam" + i);
      txt(s, f.c, { x, y: TOP + 0.5, w, h: 1.1, fontSize: 48, bold: true, color: col, align: "center", fontFace: "Arial" });
      s.addShape(pres.shapes.RECTANGLE, { x: x + w / 2 - 0.4, y: TOP + 1.75, w: 0.8, h: 0.06, fill: { color: col }, line: { color: col } });
      txt(s, f.h, { x: x + 0.2, y: TOP + 2.05, w: w - 0.4, h: 0.5, fontSize: 18, bold: true, align: "center" });
      txt(s, f.t, { x: x + 0.25, y: TOP + 2.7, w: w - 0.5, h: 1.6, fontSize: 16, color: HEX.gray, align: "center" });
    });
  };
  R.statusgrid = (s, d) => {
    const w = (CW - 0.3) / 2, rh = 0.92;
    d.codes.forEach((c, i) => {
      const col = i % 2 === 0 && false;
      const x = M + Math.floor(i / 5) * (w + 0.3), y = TOP + (i % 5) * (rh + 0.12);
      card(s, x, y, w, rh, HEX.tint, "code" + c.c);
      const fc = famColor(c.c);
      txt(s, c.c, { x: x + 0.2, y, w: 1.75, h: rh, fontSize: c.c.length > 3 ? 18 : 26, bold: true, color: fc, fontFace: "Arial", valign: "middle" });
      headed(s, x + 2.0, y + 0.12, w - 2.2, rh - 0.2, c.h, c.t, 16, 14);
    });
  };
  R.headers = (s, d) => {
    const w = (CW - 0.3) / 2, h = 2.4, col = [HEX.teal, HEX.amber, HEX.slate, HEX.violet];
    d.groups.forEach((g, i) => {
      const x = M + (i % 2) * (w + 0.3), y = TOP + Math.floor(i / 2) * (h + 0.3);
      card(s, x, y, w, h, HEX.tint, "hdr" + i);
      txt(s, g.h.toUpperCase(), { x: x + 0.3, y: y + 0.25, w: w - 0.6, h: 0.35, fontSize: 13, bold: true, color: col[i], charSpacing: 2 });
      g.items.forEach(([n, t], j) => {
        const yy = y + 0.75 + j * 0.8;
        txt(s, n, { x: x + 0.3, y: yy, w: w - 0.6, h: 0.35, fontSize: 16, bold: true, fontFace: MONO });
        txt(s, t, { x: x + 0.3, y: yy + 0.35, w: w - 0.6, h: 0.35, fontSize: 14, color: HEX.gray });
      });
    });
  };
  R.constraints = (s, d) => {
    txt(s, d.lead, { x: M, y: TOP - 0.05, w: CW, h: 0.45, fontSize: 17, italic: true, color: HEX.gray });
    const w = (CW - 0.6) / 3, h = 2.2;
    d.items.forEach((it, i) => {
      const x = M + (i % 3) * (w + 0.3), y = TOP + 0.6 + Math.floor(i / 3) * (h + 0.3);
      const fill = it.h === "Uniform interface" ? HEX.dark : HEX.tint;
      card(s, x, y, w, h, fill, "rc" + i);
      circleNum(s, x + 0.3, y + 0.3, 0.5, String(i + 1), it.h === "Code on demand" ? HEX.gray : HEX.amber);
      txt(s, [{ text: it.h + (it.h === "Code on demand" ? "  (optional)" : ""), options: { bold: true, fontSize: 18, breakLine: true, color: fill === HEX.dark ? HEX.white : HEX.ink } },
        { text: it.t, options: { fontSize: 15, color: fill === HEX.dark ? "BFD3DC" : HEX.gray } }], { x: x + 0.3, y: y + 1.0, w: w - 0.6, h: h - 1.1, paraSpaceAfter: 3 });
    });
  };
  R.dodont = (s, d) => {
    const cw = 4.1;
    const col = (x, items, head, color, ic) => {
      card(s, x, TOP, cw, 5.2, HEX.tint, head);
      iconCircle(s, x + 0.3, TOP + 0.3, 0.5, ic, color);
      txt(s, head, { x: x + 0.95, y: TOP + 0.3, w: cw - 1.2, h: 0.5, fontSize: 18, bold: true, color, valign: "middle" });
      items.forEach((t, i) => txt(s, t, { x: x + 0.3, y: TOP + 1.1 + i * 0.95, w: cw - 0.5, h: 0.8, fontSize: 15, fontFace: MONO, valign: "middle" }));
    };
    col(M, d.good, "Resource-oriented", HEX.teal, ICONS.check);
    col(M + cw + 0.3, d.bad, "Avoid", HEX.red, ICONS.xmark);
    const px = M + 2 * (cw + 0.3), pw = W - M - px;
    card(s, px, TOP, pw, 5.2, HEX.dark, "rules");
    txt(s, "Rules of thumb", { x: px + 0.3, y: TOP + 0.3, w: pw - 0.6, h: 0.5, fontSize: 18, bold: true, color: HEX.amber, valign: "middle" });
    txt(s, d.rules.map((r, i) => ({ text: r, options: { bullet: true, breakLine: i < d.rules.length - 1 } })),
      { x: px + 0.3, y: TOP + 1.0, w: pw - 0.5, h: 4.0, fontSize: 15, color: HEX.white, paraSpaceAfter: 12 });
  };
  R.jsontypes = (s, d) => {
    codeBox(s, M, TOP, 6.0, 5.2, d.code, 17);
    const px = M + 6.4, pw = W - M - px, rh = 0.78;
    d.types.forEach(([t, ex], i) => {
      const y = TOP + i * (rh + 0.09);
      card(s, px, y, pw, rh, HEX.tint, "type" + t);
      pill(s, px + 0.2, y + 0.17, 1.4, 0.44, t, [HEX.dark, HEX.slate, HEX.teal, HEX.amber, HEX.violet, HEX.gray][i], 14);
      txt(s, ex, { x: px + 1.85, y, w: pw - 2.0, h: rh, fontSize: 15, fontFace: MONO, valign: "middle" });
    });
  };
  R.pitfalls = (s, d) => {
    const n = d.pairs.length, rh = Math.min(0.95, (5.0 - 0.15 * (n - 1)) / n);
    const bw = 3.6, gw = 5.6, gx = M + bw + 0.6, wx = gx + gw + 0.25, ww = W - M - wx;
    const L = d.labels || ["Invalid", "Valid", "Rule"];
    txt(s, L[0].toUpperCase(), { x: M, y: TOP - 0.1, w: bw, h: 0.35, fontSize: 13, bold: true, color: HEX.red, charSpacing: 2 });
    txt(s, L[1].toUpperCase(), { x: gx, y: TOP - 0.1, w: gw, h: 0.35, fontSize: 13, bold: true, color: HEX.teal, charSpacing: 2 });
    txt(s, L[2].toUpperCase(), { x: wx, y: TOP - 0.1, w: ww, h: 0.35, fontSize: 13, bold: true, color: HEX.gray, charSpacing: 2 });
    const all = d.pairs.flatMap((p) => [...p.bad.split("\n"), ...p.good.split("\n")]);
    const fs = Math.floor(Math.min(15, (gw - 0.4) * 72 / (Math.max(...d.pairs.flatMap((p) => p.good.split("\n").map((l) => l.length))) * 0.6),
      (bw - 0.4) * 72 / (Math.max(...d.pairs.flatMap((p) => p.bad.split("\n").map((l) => l.length))) * 0.6)));
    d.pairs.forEach((p, i) => {
      const y = TOP + 0.35 + i * (rh + 0.15);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y, w: bw, h: rh, rectRadius: 0.1, fill: { color: "FBE9E8" }, line: { color: "FBE9E8" } });
      txt(s, p.bad, { x: M + 0.2, y, w: bw - 0.3, h: rh, fontSize: fs, fontFace: MONO, valign: "middle", color: "A33A36" });
      arrowR(s, M + bw + 0.1, y + rh / 2, 0.4);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: gx, y, w: gw, h: rh, rectRadius: 0.1, fill: { color: "E3F2F7" }, line: { color: "E3F2F7" } });
      txt(s, p.good, { x: gx + 0.2, y, w: gw - 0.3, h: rh, fontSize: fs, fontFace: MONO, valign: "middle", color: "0E5D78" });
      txt(s, p.why, { x: wx, y, w: ww, h: rh, fontSize: 16, bold: true, valign: "middle" });
    });
  };
  R.serialize = (s, d) => {
    const w = (CW - 0.4) / 2;
    [d.left, d.right].forEach((c, i) => {
      const x = M + i * (w + 0.4);
      pill(s, x, TOP, c.h.length * 0.125 + 0.5, 0.45, c.h, i ? HEX.amber : HEX.teal, 14);
      codeBox(s, x, TOP + 0.6, w, 4.1, c.code, 17);
    });
    txt(s, d.note, { x: M, y: 6.35, w: CW, h: 0.4, fontSize: 15, italic: true, color: HEX.gray });
  };
  R.contract = (s, d) => {
    const tw = 7.9, rh = 0.76;
    d.rows.forEach(([m, p, t, c], i) => {
      const y = TOP + i * (rh + 0.1);
      card(s, M, y, tw, rh, HEX.tint, "ep" + i);
      pill(s, M + 0.15, y + 0.16, 1.3, 0.44, m, METHOD[m], 13);
      txt(s, [{ text: p, options: { fontFace: MONO, bold: true, fontSize: 14, breakLine: true } }, { text: t, options: { fontSize: 13, color: HEX.gray } }],
        { x: M + 1.65, y: y + 0.06, w: 4.6, h: rh - 0.1, valign: "middle" });
      txt(s, c, { x: M + 6.2, y, w: tw - 6.3, h: rh, fontSize: 14, bold: true, color: famColor(c), valign: "middle" });
    });
    const px = M + tw + 0.35, pw = W - M - px;
    txt(s, "Data model", { x: px, y: TOP - 0.05, w: pw, h: 0.4, fontSize: 16, bold: true });
    codeBox(s, px, TOP + 0.4, pw, 4.75, d.model, 16);
  };
  R.exchange = (s, d) => {
    const w = 5.6, gap = CW - 2 * w;
    const row = (y, h, req, res, label) => {
      txt(s, label, { x: M, y: y - 0.38, w: CW, h: 0.32, fontSize: 13, bold: true, color: HEX.gray, charSpacing: 2 });
      codeBox(s, M, y, w, h, req, 15);
      arrowR(s, M + w + 0.15, y + h / 2, gap - 0.3, HEX.amber);
      codeBox(s, M + w + gap, y, w, h, res, 15);
    };
    row(TOP + 0.25, 2.35, d.req, d.res, "PARTIAL UPDATE  →  200 OK");
    row(TOP + 3.05, 1.95, d.req2, d.res2, "FILTERED READ  →  200 OK + ARRAY");
  };
  R.layers = (s, d) => {
    const bw = 5.0, bh = 0.78, gap = 0.27;
    const fills = [HEX.amber, HEX.dark, HEX.dark, HEX.dark, HEX.teal];
    d.layers.forEach((l, i) => {
      const y = TOP + i * (bh + gap);
      card(s, M, y, bw, bh, fills[i], "layer" + i);
      txt(s, [{ text: l.h, options: { bold: true, fontSize: 16, breakLine: true } }, { text: l.t, options: { fontSize: 13, color: i === 0 || i === 4 ? HEX.white : "BFD3DC" } }],
        { x: M + 0.25, y, w: bw - 0.5, h: bh, color: HEX.white, valign: "middle" });
      if (i < d.layers.length - 1) arrowD(s, M + bw / 2, y + bh + 0.02, gap - 0.04);
    });
    (d.sideLabels || []).forEach((l) => txt(s, l.text, { x: M + bw + 0.15, y: TOP + l.y, w: 1.4, h: 0.3, fontSize: 13, color: HEX.gray, fontFace: MONO }));
    const px = M + bw + 1.6, pw = W - M - px;
    d.points.forEach((p, i) => {
      const y = TOP + i * 1.32;
      card(s, px, y, pw, 1.12, HEX.tint, "lp" + i);
      circleNum(s, px + 0.25, y + 0.31, 0.5, String(i + 1), HEX.amber);
      txt(s, p, { x: px + 0.95, y, w: pw - 1.15, h: 1.12, fontSize: 16, valign: "middle" });
    });
  };
  R.errors = (s, d) => {
    codeBox(s, M, TOP, 6.9, 5.2, d.code, 16);
    const px = M + 7.25, pw = W - M - px, step = 1.3;
    d.rules.forEach((r, i) => {
      const y = TOP + i * step;
      card(s, px, y, pw, step - 0.15, HEX.tint, "er" + i);
      headed(s, px + 0.25, y + 0.15, pw - 0.5, step - 0.4, r.h, r.t, 16, 14);
    });
  };
  R.security = (s, d) => {
    const ic = [ICONS.https, ICONS.validate, ICONS.auth, ICONS.secret, ICONS.cors, ICONS.sql];
    const w = (CW - 0.6) / 3, h = 2.4;
    d.items.forEach((it, i) => {
      const x = M + (i % 3) * (w + 0.3), y = TOP + Math.floor(i / 3) * (h + 0.3);
      card(s, x, y, w, h, HEX.tint, "sec" + i);
      iconCircle(s, x + 0.3, y + 0.3, 0.7, ic[i], i % 2 ? HEX.teal : HEX.dark);
      headed(s, x + 0.3, y + 1.15, w - 0.6, h - 1.2, it.h, it.t, 17, 14);
    });
  };
  R.tools = async (s, d) => {
    codeBox(s, M, TOP, 7.0, 5.2, d.code, 16);
    const ic = d.icons ? await Promise.all(d.icons.map((n) => icon(fa[n]))) : [ICONS.devtools, ICONS.terminal, ICONS.postman, ICONS.ci];
    const px = M + 7.35, pw = W - M - px, step = 1.3;
    d.tools.forEach((t, i) => {
      const y = TOP + i * step;
      card(s, px, y, pw, step - 0.15, HEX.tint, "tool" + i);
      iconCircle(s, px + 0.2, y + 0.27, 0.6, ic[i], [HEX.slate, HEX.dark, HEX.amber, HEX.teal][i]);
      headed(s, px + 1.0, y + 0.12, pw - 1.15, step - 0.35, t.h, t.t, 15, 13);
    });
  };
  R.mistakes = (s, d) => {
    const w = (CW - 0.5) / 2, rh = 0.56;
    txt(s, "MISTAKE", { x: M + 0.55, y: TOP - 0.1, w, h: 0.3, fontSize: 12, bold: true, color: HEX.red, charSpacing: 2 });
    txt(s, "INSTEAD", { x: M + w + 1.05, y: TOP - 0.1, w, h: 0.3, fontSize: 12, bold: true, color: HEX.teal, charSpacing: 2 });
    d.items.forEach(([bad, good], i) => {
      const y = TOP + 0.3 + i * (rh + 0.06);
      card(s, M, y, CW, rh, i % 2 ? HEX.white : HEX.tint, "mk" + i);
      iconCircle(s, M + 0.12, y + 0.1, 0.36, ICONS.xmark, HEX.red);
      txt(s, bad, { x: M + 0.6, y, w: w - 0.1, h: rh, fontSize: 15, valign: "middle" });
      iconCircle(s, M + w + 0.6, y + 0.1, 0.36, ICONS.check, HEX.teal);
      txt(s, good, { x: M + w + 1.1, y, w: w - 0.6, h: rh, fontSize: 15, valign: "middle", bold: true });
    });
  };
  R.summary = async (s, d) => {
    const ic = d.icons ? await Promise.all(d.icons.map((n) => icon(fa[n]))) : [ICONS.http, ICONS.rest, ICONS.json], col = [HEX.teal, HEX.amber, HEX.violet];
    const w = (CW - 0.6) / 3;
    d.cols.forEach((c, i) => {
      const x = M + i * (w + 0.3);
      card(s, x, TOP, w, 2.55, HEX.tint, "sum" + i);
      iconCircle(s, x + 0.3, TOP + 0.3, 0.7, ic[i], col[i]);
      txt(s, c.h, { x: x + 1.2, y: TOP + 0.3, w: w - 1.4, h: 0.7, fontSize: 24, bold: true, valign: "middle" });
      txt(s, c.t, { x: x + 0.3, y: TOP + 1.2, w: w - 0.6, h: 1.25, fontSize: 15, color: HEX.gray });
    });
    card(s, M, 4.35, CW, 2.25, HEX.dark, "takeaways");
    txt(s, d.takeTitle || "Three things to remember", { x: M + 0.35, y: 4.5, w: CW - 0.7, h: 0.45, fontSize: 17, bold: true, color: HEX.amber });
    d.takeaways.forEach((t, i) => {
      circleNum(s, M + 0.35, 5.08 + i * 0.5, 0.36, String(i + 1), HEX.teal);
      txt(s, t, { x: M + 0.9, y: 5.06 + i * 0.5, w: CW - 1.3, h: 0.4, fontSize: 16, color: HEX.white, valign: "middle" });
    });
  };
  R.refs = (s, d) => {
    txt(s, d.refs.map((r, i) => ({ text: r, options: { bullet: { type: "number" }, breakLine: i < d.refs.length - 1 } })),
      { x: M, y: TOP, w: CW, h: 5.2, fontSize: 17, paraSpaceAfter: 9 });
  };

  // ── assemble ──────────────────────────────────
  let cur = null, secName = "Introduction";
  for (const [i, d] of slides.entries()) {
    if (d.section) secName = d.section;
    const sec = secName;
    if (sec !== cur) { pres.addSection({ title: sec }); cur = sec; }
    const master = d.type === "title" || d.type === "end" ? "DARK_TITLE" : d.type === "section" ? "SECTION" : "CONTENT";
    const s = pres.addSlide({ masterName: master, sectionTitle: sec });
    if (master === "CONTENT") s.addText(d.title, { placeholder: "title" });
    if (!R[d.type]) throw new Error("no renderer " + d.type);
    await R[d.type](s, d);
    const who = TEAM.members[d.speaker === "A" ? 0 : 1];
    s.addNotes(`Speaker: ${who.name}\n\n` + d.notes);
  }

  const out = process.argv[2] || "presentation.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("wrote", out);
})();
