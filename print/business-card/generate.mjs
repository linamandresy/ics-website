/**
 * ICS business card generator.
 *
 * Trim: 3.5 in × 2 in (North American standard).
 * Bleed PDF: 0.125 in on each side (3.75 × 2.25 in).
 * Content sits inside a 0.125 in safe zone.
 *
 *   npm run print:card
 *
 * Colors are RGB matching the website. Approximate uncalibrated CMYK
 * is documented in README.md — supply a profiled conversion at press.
 */

import { createWriteStream } from "node:fs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const PDFDocument = require("pdfkit");

const here = path.dirname(fileURLToPath(import.meta.url));
const fontDir = path.join(here, "fonts");
const svgDir = path.join(here, "svg");

const FONTS = {
  display: path.join(fontDir, "SpaceGrotesk-Medium.ttf"),
  displayBold: path.join(fontDir, "SpaceGrotesk-Bold.ttf"),
  sans: path.join(fontDir, "Inter-Regular.ttf"),
  sansMedium: path.join(fontDir, "Inter-Medium.ttf"),
  mono: path.join(fontDir, "IBMPlexMono-Medium.ttf"),
};

const PT = 72;
const TRIM_W = 3.5 * PT; // 252
const TRIM_H = 2 * PT; // 144
const BLEED = 0.125 * PT; // 9
const CUT = 10;
const FRAME = 7;

const C = {
  black: "#0B0D0C",
  ink: "#161A18",
  paper: "#F4F6F4",
  green: "#159A4A",
  greenBright: "#1FB85A",
  muted: "#5C635E",
  line: "#CFD6D0",
};

const COPY = {
  given: "Lina Mandresy",
  family: "Rabenandrasana",
  title: "Founder & Technical Lead — ICS",
  legal: "IT Consulting Services",
  phone: "+1 (416) 732 9879",
  email: "mandresy.rabenandrasana@outlook.com",
  web: "ics.ca",
  linkedin: "linkedin.com/in/lina-mandresy",
  service: "Provide accompaniment to transform your business digitally.",
  place: "Canada",
};

/** 24×24 geometric glyphs — ICS green, not official brand marks. */
const GLYPH = {
  phone:
    "M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.507 1.91l-.652.652a.375.375 0 00-.105.33 12.035 12.035 0 006.948 6.948.375.375 0 00.33-.105l.652-.652A1.875 1.875 0 0116.657 13.1l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z",
  chat: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
};

function loadFonts(doc) {
  doc.registerFont("display", FONTS.display);
  doc.registerFont("displayBold", FONTS.displayBold);
  doc.registerFont("sans", FONTS.sans);
  doc.registerFont("sansMedium", FONTS.sansMedium);
  doc.registerFont("mono", FONTS.mono);
}

function unitsPerEm(doc) {
  return doc._font?.font?.unitsPerEm || 1000;
}

function ascentOf(doc, size) {
  const font = doc._font?.font;
  const upm = unitsPerEm(doc);
  const ascent = font?.ascent ?? doc._font?.ascender ?? upm * 0.8;
  return (ascent / upm) * size;
}

function fillText(doc, str, x, yBaseline, opts = {}) {
  const {
    font = "sans",
    size = 8,
    color = C.ink,
    characterSpacing = 0,
    align = "left",
  } = opts;
  doc.font(font).fontSize(size).fillColor(color);
  const w = doc.widthOfString(str, { characterSpacing });
  let tx = x;
  if (align === "center") tx = x - w / 2;
  if (align === "right") tx = x - w;
  const top = yBaseline - ascentOf(doc, size);
  const savedX = doc.x;
  const savedY = doc.y;
  // _fragment draws glyphs only — doc.text() wraps and can auto-add pages
  // on a 2-inch card.
  doc._fragment(str, tx, top, { characterSpacing });
  doc.x = savedX;
  doc.y = savedY;
  return w;
}

function clipOutline(doc, x, y, w, h, cut) {
  doc
    .moveTo(x, y)
    .lineTo(x + w - cut, y)
    .lineTo(x + w, y + cut)
    .lineTo(x + w, y + h)
    .lineTo(x, y + h)
    .closePath();
}

function strokeArc(doc, cx, cy, r, startDeg, endDeg, lineWidth, color) {
  const start = (startDeg * Math.PI) / 180;
  const end = (endDeg * Math.PI) / 180;
  doc.save();
  doc.lineWidth(lineWidth).lineCap("round").strokeColor(color);
  doc.moveTo(cx + r * Math.cos(start), cy + r * Math.sin(start));
  doc.arc(cx, cy, r, start, end, false);
  doc.stroke();
  doc.restore();
}

/** ICS mark in the canonical 200×252 viewBox space, then transformed. */
function drawLogo(doc, originX, originY, scale, { ink, green }) {
  doc.save();
  doc.translate(originX, originY);
  doc.scale(scale);

  strokeArc(doc, 100, 92, 68, 190, 350, 2.2, ink);
  strokeArc(doc, 100, 92, 68, 10, 82, 2.2, ink);
  strokeArc(doc, 100, 92, 68, 98, 170, 2.2, ink);

  doc.circle(32, 92, 4.2).fill(green);
  doc.circle(168, 92, 4.2).fill(green);

  doc
    .moveTo(100, 118)
    .lineTo(100, 204)
    .lineWidth(2.2)
    .lineCap("butt")
    .strokeColor(ink)
    .stroke();

  doc
    .circle(100, 218, 12)
    .lineWidth(2.2)
    .strokeColor(green)
    .stroke();
  doc.circle(100, 218, 3.4).fill(green);

  doc.restore();

  // Type in page space so PDFKit's text matrix is not mixed with scale().
  fillText(doc, "ICS", originX + 100 * scale, originY + 106 * scale, {
    font: "displayBold",
    size: 44 * scale,
    color: ink,
    characterSpacing: 2.64 * scale,
    align: "center",
  });
}

function drawNodeDivider(doc, cx, y, half, { line, nodeStroke, nodeFill }) {
  const nodeR = 2.2;
  doc
    .save()
    .lineWidth(0.6)
    .strokeColor(line)
    .moveTo(cx - half, y)
    .lineTo(cx - nodeR - 3.5, y)
    .stroke()
    .moveTo(cx + nodeR + 3.5, y)
    .lineTo(cx + half, y)
    .stroke();
  doc
    .circle(cx, y, nodeR)
    .lineWidth(1.1)
    .strokeColor(nodeStroke)
    .fillColor(nodeFill)
    .fillAndStroke();
  doc.restore();
}

function drawPlace(doc, cx, y, { color, size = 5 }) {
  const tracking = size * 0.22;
  doc.font("mono").fontSize(size);
  const w = doc.widthOfString(COPY.place, { characterSpacing: tracking });
  const node = 2.9;
  const gap = 6;
  const start = cx - (node + gap + w) / 2;
  doc.circle(start + node / 2, y - size * 0.28, 1.45).fill(color);
  fillText(doc, COPY.place, start + node + gap, y, {
    font: "mono",
    size,
    color,
    characterSpacing: tracking,
    align: "left",
  });
}

function drawGlyph(doc, d, x, y, size, color) {
  doc.save();
  doc.translate(x, y);
  doc.scale(size / 24);
  doc.path(d).fill(color);
  doc.restore();
}

function glyphSvg(d, x, y, size, color) {
  const k = (size / 24).toFixed(4);
  return `<g transform="translate(${x} ${y}) scale(${k})"><path fill="${color}" d="${d}"/></g>`;
}

function xml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function drawFront(doc, ox, oy) {
  const w = TRIM_W;
  const h = TRIM_H;

  clipOutline(doc, ox + FRAME, oy + FRAME, w - FRAME * 2, h - FRAME * 2, CUT);
  doc.lineWidth(0.55).strokeColor("#F4F6F4").opacity(0.22).stroke().opacity(1);

  // Node sitting on the clipped corner — same language as the logo gaps.
  const clipInnerX = ox + w - FRAME - CUT;
  const clipInnerY = oy + FRAME;
  doc.circle(clipInnerX, clipInnerY, 1.7).fill(C.greenBright);

  const scale = 0.445;
  const logoW = 200 * scale;
  const logoH = 252 * scale;
  const logoX = ox + (w - logoW) / 2;
  const logoY = oy + 4;
  drawLogo(doc, logoX, logoY, scale, { ink: C.paper, green: C.greenBright });

  drawPlace(doc, ox + w / 2, oy + h - 13, {
    color: C.greenBright,
    size: 4.8,
  });
}

function drawBack(doc, ox, oy) {
  const w = TRIM_W;
  const h = TRIM_H;

  clipOutline(doc, ox + FRAME, oy + FRAME, w - FRAME * 2, h - FRAME * 2, CUT);
  doc.lineWidth(0.55).strokeColor(C.black).opacity(0.16).stroke().opacity(1);

  const clipInnerX = ox + w - FRAME - CUT;
  const clipInnerY = oy + FRAME;
  doc.circle(clipInnerX, clipInnerY, 1.7).fill(C.green);

  // Concentric connection node — logo device, top-right, inside the safe zone.
  const nx = ox + w - 22;
  const ny = oy + 22;
  doc.circle(nx, ny, 6.5).lineWidth(1.15).strokeColor(C.green).stroke();
  doc.circle(nx, ny, 1.85).fill(C.green);

  const left = ox + 18;
  const right = ox + w - 18;
  const icon = 7.1;

  fillText(doc, COPY.given, left, oy + 22, {
    font: "display",
    size: 12,
    color: C.black,
  });
  fillText(doc, COPY.family, left, oy + 35, {
    font: "display",
    size: 12,
    color: C.black,
  });

  fillText(doc, COPY.title, left, oy + 48, {
    font: "sans",
    size: 6.5,
    color: C.ink,
  });
  fillText(doc, COPY.legal, left, oy + 57, {
    font: "sansMedium",
    size: 6.5,
    color: C.muted,
  });

  const phoneY = oy + 71;
  const iconTop = phoneY - 5.55;
  drawGlyph(doc, GLYPH.phone, left, iconTop, icon, C.green);
  drawGlyph(doc, GLYPH.chat, left + icon + 2.3, iconTop, icon, C.green);
  fillText(doc, COPY.phone, left + icon * 2 + 5.2, phoneY, {
    font: "sans",
    size: 6.5,
    color: C.black,
  });
  fillText(doc, COPY.web, right, phoneY, {
    font: "sans",
    size: 6.5,
    color: C.black,
    align: "right",
  });

  fillText(doc, COPY.email, left, oy + 81, {
    font: "sans",
    size: 6.4,
    color: C.black,
  });
  fillText(doc, COPY.linkedin, left, oy + 91, {
    font: "sans",
    size: 6.5,
    color: C.black,
  });
  fillText(doc, "Toronto, ON", left, oy + 100, {
    font: "sans",
    size: 6.2,
    color: C.muted,
  });

  drawNodeDivider(doc, ox + w / 2, oy + 110, 42, {
    line: C.line,
    nodeStroke: C.green,
    nodeFill: C.paper,
  });

  fillText(doc, COPY.service, left, oy + 122, {
    font: "sans",
    size: 6.2,
    color: C.muted,
  });

  drawPlace(doc, ox + w / 2, oy + h - 12, { color: C.green, size: 4.8 });
}

function paintPage(doc, { bleed, side }) {
  const pageW = TRIM_W + (bleed ? BLEED * 2 : 0);
  const pageH = TRIM_H + (bleed ? BLEED * 2 : 0);
  const ox = bleed ? BLEED : 0;
  const oy = bleed ? BLEED : 0;

  if (side === "front") {
    doc.rect(0, 0, pageW, pageH).fill(C.black);
    drawFront(doc, ox, oy);
  } else {
    doc.rect(0, 0, pageW, pageH).fill(C.paper);
    drawBack(doc, ox, oy);
  }
}

function writePdf(filePath, { bleed }) {
  const pageW = TRIM_W + (bleed ? BLEED * 2 : 0);
  const pageH = TRIM_H + (bleed ? BLEED * 2 : 0);

  const doc = new PDFDocument({
    autoFirstPage: false,
    size: [pageW, pageH],
    margin: 0,
    info: {
      Title: "ICS — Business Card",
      Author: "ICS — IT Consulting Services",
      Subject:
        "Two-sided business card. Page 1 front, page 2 back. RGB brand colors.",
      Keywords: "ICS, business card, IT Consulting Services",
    },
    pdfVersion: "1.7",
    compress: true,
  });

  const stream = createWriteStream(filePath);
  const done = new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
    doc.on("error", reject);
  });
  doc.pipe(stream);
  loadFonts(doc);

  let pages = 0;
  doc.on("pageAdded", () => {
    pages += 1;
  });

  doc.addPage({ size: [pageW, pageH], margin: 0 });
  paintPage(doc, { bleed, side: "front" });
  doc.addPage({ size: [pageW, pageH], margin: 0 });
  paintPage(doc, { bleed, side: "back" });
  doc.end();
  return done.then(() => {
    if (pages !== 2) {
      throw new Error(`${path.basename(filePath)} has ${pages} pages; expected 2`);
    }
  });
}

function logoSvgMarkup(ink, green) {
  return `
  <path d="M33.05 80.19 A 68 68 0 0 1 166.95 80.19" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M166.95 103.81 A 68 68 0 0 1 109.46 159.34" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M90.54 159.34 A 68 68 0 0 1 33.05 103.81" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="32" cy="92" r="4.2" fill="${green}"/>
  <circle cx="168" cy="92" r="4.2" fill="${green}"/>
  <text x="100" y="106" text-anchor="middle" fill="${ink}" font-family="'Space Grotesk', ui-sans-serif, sans-serif" font-size="44" font-weight="700" letter-spacing="0.06em">ICS</text>
  <path d="M100 118 V 204" stroke="${ink}" stroke-width="2.2"/>
  <circle cx="100" cy="218" r="12" fill="none" stroke="${green}" stroke-width="2.2"/>
  <circle cx="100" cy="218" r="3.4" fill="${green}"/>`;
}

function fontFaceCss() {
  return `@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&amp;family=Inter:wght@400;500&amp;family=Space+Grotesk:wght@500;700&amp;display=swap");`;
}

function writeSvgs() {
  fs.mkdirSync(svgDir, { recursive: true });

  const front = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="3.5in" height="2in" viewBox="0 0 252 144" role="img" aria-labelledby="frontTitle">
  <title id="frontTitle">ICS business card — front</title>
  <style><![CDATA[
    ${fontFaceCss().replace(/&amp;/g, "&")}
  ]]></style>
  <rect width="252" height="144" fill="${C.black}"/>
  <path d="M7 7 H 235 L 245 17 V 137 H 7 Z" fill="none" stroke="${C.paper}" stroke-width="0.55" stroke-opacity="0.22"/>
  <circle cx="235" cy="7" r="1.7" fill="${C.greenBright}"/>
  <g transform="translate(81.5 4) scale(0.445)">
    ${logoSvgMarkup(C.paper, C.greenBright)}
  </g>
  <g font-family="'IBM Plex Mono', ui-monospace, monospace" font-size="4.8" font-weight="500" letter-spacing="1.06" fill="${C.greenBright}">
    <text text-anchor="middle" x="130" y="131">${COPY.place}</text>
  </g>
  <circle cx="112" cy="129.6" r="1.45" fill="${C.greenBright}"/>
</svg>
`;

  const back = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="3.5in" height="2in" viewBox="0 0 252 144" role="img" aria-labelledby="backTitle">
  <title id="backTitle">ICS business card — back</title>
  <style><![CDATA[
    ${fontFaceCss().replace(/&amp;/g, "&")}
  ]]></style>
  <rect width="252" height="144" fill="${C.paper}"/>
  <path d="M7 7 H 235 L 245 17 V 137 H 7 Z" fill="none" stroke="${C.black}" stroke-width="0.55" stroke-opacity="0.16"/>
  <circle cx="235" cy="7" r="1.7" fill="${C.green}"/>
  <circle cx="230" cy="22" r="6.5" fill="none" stroke="${C.green}" stroke-width="1.15"/>
  <circle cx="230" cy="22" r="1.85" fill="${C.green}"/>
  <text x="18" y="22" font-family="'Space Grotesk', ui-sans-serif, sans-serif" font-size="12" font-weight="500" fill="${C.black}">${xml(COPY.given)}</text>
  <text x="18" y="35" font-family="'Space Grotesk', ui-sans-serif, sans-serif" font-size="12" font-weight="500" fill="${C.black}">${xml(COPY.family)}</text>
  <text x="18" y="48" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.5" fill="${C.ink}">${xml(COPY.title)}</text>
  <text x="18" y="57" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.5" font-weight="500" fill="${C.muted}">${xml(COPY.legal)}</text>
  ${glyphSvg(GLYPH.phone, 18, 65.45, 7.1, C.green)}
  ${glyphSvg(GLYPH.chat, 27.4, 65.45, 7.1, C.green)}
  <text x="37.4" y="71" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.5" fill="${C.black}">${xml(COPY.phone)}</text>
  <text x="234" y="71" text-anchor="end" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.5" fill="${C.black}">${xml(COPY.web)}</text>
  <text x="18" y="81" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.4" fill="${C.black}">${xml(COPY.email)}</text>
  <text x="18" y="91" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.5" fill="${C.black}">${xml(COPY.linkedin)}</text>
  <text x="18" y="100" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.2" fill="${C.muted}">Toronto, ON</text>
  <path d="M84 110 H 120.3" stroke="${C.line}" stroke-width="0.6"/>
  <path d="M131.7 110 H 168" stroke="${C.line}" stroke-width="0.6"/>
  <circle cx="126" cy="110" r="2.2" fill="${C.paper}" stroke="${C.green}" stroke-width="1.1"/>
  <text x="18" y="122" font-family="Inter, ui-sans-serif, sans-serif" font-size="6.2" fill="${C.muted}">${xml(COPY.service)}</text>
  <g font-family="'IBM Plex Mono', ui-monospace, monospace" font-size="4.8" font-weight="500" letter-spacing="1.06" fill="${C.green}">
    <text text-anchor="middle" x="130" y="132">${xml(COPY.place)}</text>
  </g>
  <circle cx="112" cy="130.6" r="1.45" fill="${C.green}"/>
</svg>
`;

  fs.writeFileSync(path.join(svgDir, "front.svg"), front);
  fs.writeFileSync(path.join(svgDir, "back.svg"), back);
}

async function main() {
  for (const file of Object.values(FONTS)) {
    if (!fs.existsSync(file)) {
      throw new Error(`Missing font: ${file}`);
    }
  }

  const trimPath = path.join(here, "ics-business-card.pdf");
  const bleedPath = path.join(here, "ics-business-card-bleed.pdf");

  await writePdf(trimPath, { bleed: false });
  await writePdf(bleedPath, { bleed: true });
  writeSvgs();

  console.log("Wrote");
  console.log("  ", trimPath);
  console.log("  ", bleedPath);
  console.log("  ", path.join(svgDir, "front.svg"));
  console.log("  ", path.join(svgDir, "back.svg"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
