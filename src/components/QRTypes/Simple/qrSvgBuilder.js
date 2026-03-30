import qrcodeGenerator from "qrcode-generator";

const DEFAULT_DATA = "https://www.google.com";

export function buildQrSvg({
  size,
  data,
  dotColor,
  bgColor,
  bgImage,
  bgImageFit,
  bgImageOpacity,
  dotType,
  cornerSquareType,
  cornerSquareColor,
  cornerDotType,
  cornerDotColor,
  logo,
  qrOutlineShape,
  qrOutlineColor,
  qrOutlineThickness,
  qrOutlineDasharray,
  qrOutlineRound,
}) {
  const safeData = data || DEFAULT_DATA;

  // qrcode-generator is CJS in many builds; support both default + direct import
  const makeQr = qrcodeGenerator?.default || qrcodeGenerator;
  const qr = makeQr(0, "M");
  qr.addData(safeData);
  qr.make();

  const count = qr.getModuleCount();
  const quiet = 0; // quiet zone modules
  const outlineShape = qrOutlineShape || "square";
  const totalModules = count + quiet * 2;

  let shapeScale = 1;
  if (outlineShape === "square-border") shapeScale = 0.9;
  else if (outlineShape === "star") shapeScale = 0.39;
  else if (outlineShape === "chat") shapeScale = 0.68;
  else if (outlineShape === "circle") shapeScale = 1 / Math.sqrt(2);
  else if (outlineShape === "diamond") shapeScale = 0.5;
  else if (outlineShape === "heart") shapeScale = 0.55;
  else if (outlineShape === "rounded") shapeScale = 0.96;

  const effectiveSize = outlineShape === "square" ? size : size * shapeScale;
  const module = Math.max(1, Math.floor(effectiveSize / totalModules));

  const actualSize = module * totalModules;
  const offset = Math.floor((size - actualSize) / 2);

  const svgParts = [];
  svgParts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block">`
  );

  const outlineColor = qrOutlineColor || dotColor || "#000000";
  if (outlineShape !== "square") {
    const s = size;
    let clipContent = "";
    if (outlineShape === "square-border") {
      clipContent = "";
    } else if (outlineShape === "circle") {
      clipContent = `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}"/>`;
    } else if (outlineShape === "rounded") {
      const baseRound = typeof qrOutlineRound === "number" ? qrOutlineRound : 0.15;
      const rx = Math.max(2, s * baseRound);
      clipContent = `<rect x="0" y="0" width="${s}" height="${s}" rx="${rx}" ry="${rx}"/>`;
    } else if (outlineShape === "diamond") {
      clipContent = `<polygon points="${s / 2},0 ${s},${s / 2} ${s / 2},${s} 0,${s / 2}"/>`;
    } else if (outlineShape === "heart") {
      const sx = s / 16;
      const sy = s / 16;
      const p = (px, py) => `${px * sx},${py * sy}`;
      clipContent = `<path d="M ${p(1.24264, 8.24264)} L ${p(8, 15)} L ${p(
        14.7574,
        8.24264
      )} C ${p(15.553, 7.44699)} ${p(16, 6.36786)} ${p(
        16,
        5.24264
      )} V ${5.05234 * sy} C ${p(16, 2.8143)} ${p(14.1857, 1)} ${p(
        11.9477,
        1
      )} C ${p(10.7166, 1)} ${p(9.55233, 1.55959)} ${p(
        8.78331,
        2.52086
      )} L ${p(8, 3.5)} L ${p(7.21669, 2.52086)} C ${p(
        6.44767,
        1.55959
      )} ${p(5.28338, 1)} ${p(4.05234, 1)} C ${p(
        1.8143,
        1
      )} ${p(0, 2.8143)} ${p(0, 5.05234)} V ${5.24264 * sy} C ${p(
        0,
        6.36786
      )} ${p(0.44699, 7.44699)} ${p(1.24264, 8.24264)} Z"/>`;
    } else if (outlineShape === "chat") {
      const r = s * 0.16;
      const bodyWidth = s * 0.82;
      const bodyHeight = s * 0.74;
      const bodyX = (s - bodyWidth) / 2;
      const bodyY = (s - bodyHeight) / 2;
      const tailWidth = s * 0.16;
      const tailHeight = s * 0.14;
      const tailX = bodyX + bodyWidth * 0.55;
      const tailY = bodyY + bodyHeight;
      const dChat = [
        `M ${bodyX + r} ${bodyY}`,
        `H ${bodyX + bodyWidth - r}`,
        `Q ${bodyX + bodyWidth} ${bodyY} ${bodyX + bodyWidth} ${bodyY + r}`,
        `V ${bodyY + bodyHeight - r}`,
        `Q ${bodyX + bodyWidth} ${bodyY + bodyHeight} ${bodyX + bodyWidth - r} ${
          bodyY + bodyHeight
        }`,
        `L ${tailX + tailWidth} ${bodyY + bodyHeight}`,
        `L ${tailX + tailWidth * 0.55} ${tailY + tailHeight}`,
        `L ${tailX} ${bodyY + bodyHeight}`,
        `H ${bodyX + r}`,
        `Q ${bodyX} ${bodyY + bodyHeight} ${bodyX} ${bodyY + bodyHeight - r}`,
        `V ${bodyY + r}`,
        `Q ${bodyX} ${bodyY} ${bodyX + r} ${bodyY}`,
        "Z",
      ].join(" ");
      clipContent = `<path d="${dChat}"/>`;
    } else if (outlineShape === "star") {
      const scale = s / 24;
      const p = (px, py) => `${px * scale},${py * scale}`;
      const dStar = [
        `M ${p(9.15316, 5.40838)}`,
        `C ${p(10.4198, 3.13613)} ${p(11.0531, 2)} ${p(12, 2)}`,
        `C ${p(12.9469, 2)} ${p(13.5802, 3.13612)} ${p(14.8468, 5.40837)}`,
        `L ${p(15.1745, 5.99623)}`,
        `C ${p(15.5345, 6.64193)} ${p(15.7144, 6.96479)} ${p(15.9951, 7.17781)}`,
        `C ${p(16.2757, 7.39083)} ${p(16.6251, 7.4699)} ${p(17.3241, 7.62805)}`,
        `L ${p(17.9605, 7.77203)}`,
        `C ${p(20.4201, 8.32856)} ${p(21.65, 8.60682)} ${p(21.9426, 9.54773)}`,
        `C ${p(22.2352, 10.4886)} ${p(21.3968, 11.4691)} ${p(19.7199, 13.4299)}`,
        `L ${p(19.2861, 13.9372)}`,
        `C ${p(18.8096, 14.4944)} ${p(18.5713, 14.773)} ${p(18.4641, 15.1177)}`,
        `C ${p(18.357, 15.4624)} ${p(18.393, 15.8341)} ${p(18.465, 16.5776)}`,
        `L ${p(18.5306, 17.2544)}`,
        `C ${p(18.7841, 19.8706)} ${p(18.9109, 21.1787)} ${p(18.1449, 21.7602)}`,
        `C ${p(17.3788, 22.3417)} ${p(16.2273, 21.8115)} ${p(13.9243, 20.7512)}`,
        `L ${p(13.3285, 20.4768)}`,
        `C ${p(12.6741, 20.1755)} ${p(12.3469, 20.0248)} ${p(12, 20.0248)}`,
        `C ${p(11.6531, 20.0248)} ${p(11.3259, 20.1755)} ${p(10.6715, 20.4768)}`,
        `L ${p(10.0757, 20.7512)}`,
        `C ${p(7.77268, 21.8115)} ${p(6.62118, 22.3417)} ${p(5.85515, 21.7602)}`,
        `C ${p(5.08912, 21.1787)} ${p(5.21588, 19.8706)} ${p(5.4694, 17.2544)}`,
        `L ${p(5.53498, 16.5776)}`,
        `C ${p(5.60703, 15.8341)} ${p(5.64305, 15.4624)} ${p(5.53586, 15.1177)}`,
        `C ${p(5.42868, 14.773)} ${p(5.19043, 14.4944)} ${p(4.71392, 13.9372)}`,
        `L ${p(4.2801, 13.4299)}`,
        `C ${p(2.60325, 11.4691)} ${p(1.76482, 10.4886)} ${p(2.05742, 9.54773)}`,
        `C ${p(2.35002, 8.60682)} ${p(3.57986, 8.32856)} ${p(6.03954, 7.77203)}`,
        `L ${p(6.67589, 7.62805)}`,
        `C ${p(7.37485, 7.4699)} ${p(7.72433, 7.39083)} ${p(8.00494, 7.17781)}`,
        `C ${p(8.28555, 6.96479)} ${p(8.46553, 6.64194)} ${p(8.82547, 5.99623)}`,
        `L ${p(9.15316, 5.40838)}`,
        "Z",
      ].join(" ");
      clipContent = `<path d="${dStar}"/>`;
    }

    if (clipContent) {
      svgParts.push(`<defs><clipPath id="qrOutlineClip">${clipContent}</clipPath></defs>`);
      svgParts.push(`<g clip-path="url(#qrOutlineClip)">`);
    }
  }

  svgParts.push(`<rect x="0" y="0" width="${size}" height="${size}" fill="${bgColor || "#ffffff"}"/>`);

  const safeBgOpacity =
    typeof bgImageOpacity === "number" && Number.isFinite(bgImageOpacity)
      ? Math.max(0, Math.min(1, bgImageOpacity))
      : 1;
  const fit = bgImageFit || "cover";
  const preserveAspectRatio =
    fit === "contain" ? "xMidYMid meet" : fit === "stretch" ? "none" : "xMidYMid slice";

  if (bgImage) {
    // Use both href and xlink:href for broad SVG support.
    svgParts.push(
      `<image x="0" y="0" width="${size}" height="${size}" href="${bgImage}" xlink:href="${bgImage}" preserveAspectRatio="${preserveAspectRatio}" opacity="${safeBgOpacity}"/>`
    );
  }

  const isInFinder = (r, c) => {
    const inTL = r < 7 && c < 7;
    const inTR = r < 7 && c >= count - 7;
    const inBL = r >= count - 7 && c < 7;
    return inTL || inTR || inBL;
  };

  const drawRect = (x, y, w, h, fill, rx = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}" ry="${rx}"/>`;
  const drawCircle = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;

  const drawAsymRoundRect = (x, y, w, h, rtl, rtr, rbr, rbl, fill) => {
    const clamp = (v) => Math.max(0, Math.min(v, Math.min(w, h) / 2));
    const tl = clamp(rtl);
    const tr = clamp(rtr);
    const br = clamp(rbr);
    const bl = clamp(rbl);
    const d = [
      `M ${x + tl} ${y}`,
      `L ${x + w - tr} ${y}`,
      tr ? `Q ${x + w} ${y} ${x + w} ${y + tr}` : `L ${x + w} ${y}`,
      `L ${x + w} ${y + h - br}`,
      br ? `Q ${x + w} ${y + h} ${x + w - br} ${y + h}` : `L ${x + w} ${y + h}`,
      `L ${x + bl} ${y + h}`,
      bl ? `Q ${x} ${y + h} ${x} ${y + h - bl}` : `L ${x} ${y + h}`,
      `L ${x} ${y + tl}`,
      tl ? `Q ${x} ${y} ${x + tl} ${y}` : `L ${x} ${y}`,
      "Z",
    ]
      .filter(Boolean)
      .join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawDiamond = (cx, cy, r, fill) =>
    `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="${fill}"/>`;

  const drawTriangle = (cx, cy, r, fill) =>
    `<polygon points="${cx},${cy - r} ${cx + r},${cy + r} ${cx - r},${cy + r}" fill="${fill}"/>`;

  const drawHexagon = (cx, cy, r, fill) => {
    const a = r;
    const b = r * 0.58;
    return `<polygon points="${cx - b},${cy - a} ${cx + b},${cy - a} ${cx + r},${cy} ${cx + b},${cy + a} ${cx - b},${cy + a} ${cx - r},${cy}" fill="${fill}"/>`;
  };

  const drawStar = (cx, cy, r, fill) => {
    const r2 = r * 0.45;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 === 0 ? r : r2;
      pts.push(`${cx + rr * Math.cos(ang)},${cy + rr * Math.sin(ang)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
  };

  const drawOctagon = (cx, cy, r, fill) => {
    const k = r * 0.38;
    return `<polygon points="${[
      `${cx - k},${cy - r}`,
      `${cx + k},${cy - r}`,
      `${cx + r},${cy - k}`,
      `${cx + r},${cy + k}`,
      `${cx + k},${cy + r}`,
      `${cx - k},${cy + r}`,
      `${cx - r},${cy + k}`,
      `${cx - r},${cy - k}`,
    ].join(" ")}" fill="${fill}"/>`;
  };

  const drawPlus = (cx, cy, r, fill) => {
    const t = r * 0.42;
    const L = r;
    const x0 = cx - t / 2;
    const y0 = cy - L;
    const x1 = cx + t / 2;
    const y1 = cy + L;
    const hx0 = cx - L;
    const hy0 = cy - t / 2;
    const hx1 = cx + L;
    const hy1 = cy + t / 2;
    const d = [
      `M ${x0} ${y0}`,
      `L ${x1} ${y0}`,
      `L ${x1} ${hy0}`,
      `L ${hx1} ${hy0}`,
      `L ${hx1} ${hy1}`,
      `L ${x1} ${hy1}`,
      `L ${x1} ${y1}`,
      `L ${x0} ${y1}`,
      `L ${x0} ${hy1}`,
      `L ${hx0} ${hy1}`,
      `L ${hx0} ${hy0}`,
      `L ${x0} ${hy0}`,
      "Z",
    ].join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawX = (cx, cy, r, fill) => {
    const t = r * 0.36;
    const L = r;
    const d = [
      `M ${cx - L} ${cy - L + t}`,
      `L ${cx - L + t} ${cy - L}`,
      `L ${cx} ${cy - t}`,
      `L ${cx + L - t} ${cy - L}`,
      `L ${cx + L} ${cy - L + t}`,
      `L ${cx + t} ${cy}`,
      `L ${cx + L} ${cy + L - t}`,
      `L ${cx + L - t} ${cy + L}`,
      `L ${cx} ${cy + t}`,
      `L ${cx - L + t} ${cy + L}`,
      `L ${cx - L} ${cy + L - t}`,
      `L ${cx - t} ${cy}`,
      "Z",
    ].join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawRing = (cx, cy, r, fill) => {
    const inner = r * 0.55;
    return `<path d="M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${
      cy - r
    } Z M ${cx} ${cy - inner} A ${inner} ${inner} 0 1 0 ${cx} ${cy + inner} A ${inner} ${inner} 0 1 0 ${cx} ${
      cy - inner
    } Z" fill="${fill}" fill-rule="evenodd"/>`;
  };

  const drawDroplet = (cx, cy, r, fill) => {
    const topY = cy - r;
    const bottomY = cy + r;
    const d = [
      `M ${cx} ${topY}`,
      `C ${cx + r} ${cy - r * 0.2}, ${cx + r * 0.7} ${bottomY}, ${cx} ${bottomY}`,
      `C ${cx - r * 0.7} ${bottomY}, ${cx - r} ${cy - r * 0.2}, ${cx} ${topY}`,
      "Z",
    ].join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawPill = (x, y, w, h, fill) => {
    const rx = Math.min(w, h) * 0.5;
    return drawRect(x, y + h * 0.15, w, h * 0.7, fill, rx);
  };

  const drawSparkle = (cx, cy, r, fill) => {
    const pts = [
      `${cx},${cy - r}`,
      `${cx + r * 0.22},${cy - r * 0.22}`,
      `${cx + r},${cy}`,
      `${cx + r * 0.22},${cy + r * 0.22}`,
      `${cx},${cy + r}`,
      `${cx - r * 0.22},${cy + r * 0.22}`,
      `${cx - r},${cy}`,
      `${cx - r * 0.22},${cy - r * 0.22}`,
    ];
    return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
  };

  const drawHeart = (x, y, w, h, fill) => {
    const sx = w / 16;
    const sy = h / 16;
    const p = (px, py) => `${x + px * sx} ${y + py * sy}`;
    const d = [
      `M ${p(1.24264, 8.24264)}`,
      `L ${p(8, 15)}`,
      `L ${p(14.7574, 8.24264)}`,
      `C ${p(15.553, 7.44699)} ${p(16, 6.36786)} ${p(16, 5.24264)}`,
      `V ${y + 5.05234 * sy}`,
      `C ${p(16, 2.8143)} ${p(14.1857, 1)} ${p(11.9477, 1)}`,
      `C ${p(10.7166, 1)} ${p(9.55233, 1.55959)} ${p(8.78331, 2.52086)}`,
      `L ${p(8, 3.5)}`,
      `L ${p(7.21669, 2.52086)}`,
      `C ${p(6.44767, 1.55959)} ${p(5.28338, 1)} ${p(4.05234, 1)}`,
      `C ${p(1.8143, 1)} ${p(0, 2.8143)} ${p(0, 5.05234)}`,
      `V ${y + 5.24264 * sy}`,
      `C ${p(0, 6.36786)} ${p(0.44699, 7.44699)} ${p(1.24264, 8.24264)} Z`,
    ].join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawSpade = (x, y, w, h, fill) => {
    const sx = w / 16;
    const sy = h / 16;
    const p = (px, py) => `${x + px * sx} ${y + py * sy}`;
    const d = [
      `M ${p(8, 0)}`,
      `L ${p(1.03553, 6.96447)}`,
      `C ${p(0.372492, 7.62751)} ${p(0, 8.52678)} ${p(0, 9.46447)}`,
      `V ${y + 9.54584 * sy}`,
      `C ${p(0, 11.4535)} ${p(1.54648, 13)} ${p(3.45416, 13)}`,
      `C ${p(4.1361, 13)} ${p(4.80278, 12.7981)} ${p(5.37019, 12.4199)}`,
      `L ${p(7.125, 11.25)} L ${p(6, 15)} V ${y + 16 * sy}`,
      `H ${x + 10 * sx} V ${y + 15 * sy} L ${p(8.875, 11.25)}`,
      `L ${p(10.6298, 12.4199)}`,
      `C ${p(11.1972, 12.7981)} ${p(11.8639, 13)} ${p(12.5458, 13)}`,
      `C ${p(14.4535, 13)} ${p(16, 11.4535)} ${p(16, 9.54584)}`,
      `V ${y + 9.46447 * sy}`,
      `C ${p(16, 8.52678)} ${p(15.6275, 7.62751)} ${p(14.9645, 6.96447)}`,
      `L ${p(8, 0)} Z`,
    ].join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawClub = (x, y, w, h, fill) => {
    const sx = w / 16;
    const sy = h / 16;
    const p = (px, py) => `${x + px * sx} ${y + py * sy}`;
    const d = [
      `M ${p(12, 4)}`,
      `C ${p(12, 4.25656)} ${p(11.9758, 4.50748)} ${p(11.9297, 4.75061)}`,
      `C ${p(11.9531, 4.75021)} ${p(11.9765, 4.75)} ${p(12, 4.75)}`,
      `C ${p(14.2091, 4.75)} ${p(16, 6.54086)} ${p(16, 8.75)}`,
      `C ${p(16, 10.9591)} ${p(14.2091, 12.75)} ${p(12, 12.75)}`,
      `C ${p(10.7347, 12.75)} ${p(9.60658, 12.1625)} ${p(8.87361, 11.2454)}`,
      `L ${p(10, 15)} V ${y + 16 * sy}`,
      `H ${x + 6 * sx} V ${y + 15 * sy} L ${p(7.12639, 11.2454)}`,
      `C ${p(6.39342, 12.1625)} ${p(5.26532, 12.75)} ${p(4, 12.75)}`,
      `C ${p(1.79086, 12.75)} ${p(0, 10.9591)} ${p(0, 8.75)}`,
      `C ${p(0, 6.54086)} ${p(1.79086, 4.75)} ${p(4, 4.75)}`,
      `C ${p(4.02349, 4.75)} ${p(4.04692, 4.7502)} ${p(4.07031, 4.75061)}`,
      `C ${p(4.02415, 4.50748)} ${p(4, 4.25656)} ${p(4, 4)}`,
      `C ${p(4, 1.79086)} ${p(5.79086, 0)} ${p(8, 0)}`,
      `C ${p(10.2091, 0)} ${p(12, 1.79086)} ${p(12, 4)} Z`,
    ].join(" ");
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const gemPolygons = [
    "509.344,159.094 509.344,159.078 428.906,76.625 375.906,159.094",
    "188.531,192.547 256,445.063 323.484,192.547",
    "198.953,159.094 312.453,159.094 312.453,159.078 254.797,79.625 198.953,159.078",
    "344.422,146.188 395.375,66.938 286.906,66.938 344.406,146.188",
    "222.844,66.938 116.625,66.938 167.375,145.844",
    "83.094,76.625 2.656,159.078 2.656,159.094 136.125,159.094",
    "0,192.547 220.313,441.094 220.328,441.125 153.906,192.547",
    "358.094,192.547 291.688,441.125 291.703,441.094 512,192.547",
  ];

  const drawGem = (x, y, w, h, fill) => {
    const scaleX = w / 512;
    const scaleY = h / 512;
    const polys = gemPolygons.map((pts) => `<polygon points="${pts}" fill="${fill}"/>`).join("");
    return `<g transform="translate(${x},${y}) scale(${scaleX},${scaleY})">${polys}</g>`;
  };

  const drawMultiTriangle = (x, y, w, h, fill) => {
    const sx = w / 48;
    const sy = h / 48;
    const p = (px, py) => `${x + px * sx} ${y + py * sy}`;
    const sw = Math.max(1, (w / 48) * 4);
    const trianglePath = `M ${p(4, 41)} H ${x + 44 * sx} L ${p(24, 6)} L ${p(4, 41)} Z`;
    const linesPath = `M ${p(24, 6)} V ${y + 29.3333 * sy} M ${p(44, 41)} L ${p(
      24,
      29.3333
    )} M ${p(4, 41)} L ${p(24, 29.3333)}`;
    return `<path d="${trianglePath}" fill="${fill}"/><path d="${linesPath}" fill="none" stroke="${fill}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };

  const shieldPath =
    "M12 21.85a2 2 0 0 1-1-.25l-.3-.17A15.17 15.17 0 0 1 3 8.23v-.14a2 2 0 0 1 1-1.75l7-3.94a2 2 0 0 1 2 0l7 3.94a2 2 0 0 1 1 1.75v.14a15.17 15.17 0 0 1-7.72 13.2l-.3.17a2 2 0 0 1-.98.25zm0-17.7L5 8.09v.14a13.15 13.15 0 0 0 6.7 11.45l.3.17.3-.17A13.15 13.15 0 0 0 19 8.23v-.14z";

  const drawShield = (x, y, w, h, fill) => {
    const scaleX = w / 24;
    const scaleY = h / 24;
    return `<g transform="translate(${x},${y}) scale(${scaleX},${scaleY})"><path d="${shieldPath}" fill="${fill}"/></g>`;
  };

  const drawLeaf = (x, y, w, h, fill) => {
    const sx = w / 24;
    const sy = h / 24;
    const p = (px, py) => `${x + px * sx} ${y + py * sy}`;
    const d = `M ${p(12, 2)} C ${p(4, 8)} ${p(4, 16)} ${p(12, 22)} C ${p(20, 16)} ${p(
      20,
      8
    )} ${p(12, 2)} Z`;
    return `<path d="${d}" fill="${fill}"/>`;
  };

  const drawEyeFrameShape = (frameType, x0, y0, outer, fill) => {
    const cx = x0 + outer / 2;
    const cy = y0 + outer / 2;
    const r = outer / 2;
    if (frameType === "circle") return drawCircle(cx, cy, r, fill);
    if (frameType === "ring")
      return `<path d="M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${
        cy - r
      } Z" fill="${fill}"/>`;
    if (frameType === "diamond") return drawDiamond(cx, cy, r, fill);
    if (frameType === "hexagon") return drawHexagon(cx, cy, r, fill);
    if (frameType === "heart") return drawHeart(x0, y0, outer, outer, fill);
    if (frameType === "cut") {
      const s = outer;
      const cut = s * 0.25;
      const d = [
        `M ${x0 + cut} ${y0}`,
        `L ${x0 + s - cut} ${y0}`,
        `L ${x0 + s} ${y0 + cut}`,
        `L ${x0 + s} ${y0 + s - cut}`,
        `L ${x0 + s - cut} ${y0 + s}`,
        `L ${x0 + cut} ${y0 + s}`,
        `L ${x0} ${y0 + s - cut}`,
        `L ${x0} ${y0 + cut}`,
        "Z",
      ].join(" ");
      return `<path d="${d}" fill="${fill}"/>`;
    }
    if (frameType === "inset") {
      const s = outer;
      const m = s * 0.22;
      const d = [
        `M ${x0} ${y0}`,
        `H ${x0 + s}`,
        `V ${y0 + s}`,
        `H ${x0}`,
        "Z",
        `M ${x0 + m} ${y0 + m}`,
        `H ${x0 + s - m}`,
        `V ${y0 + s - m}`,
        `H ${x0 + m}`,
        "Z",
      ].join(" ");
      return `<path d="${d}" fill="${fill}" fill-rule="evenodd"/>`;
    }
    if (frameType === "double") {
      const s = outer;
      const mOuter = s * 0.12;
      const mInner = s * 0.32;
      const outerPath = [
        `M ${x0} ${y0}`,
        `H ${x0 + s}`,
        `V ${y0 + s}`,
        `H ${x0}`,
        "Z",
        `M ${x0 + mOuter} ${y0 + mOuter}`,
        `H ${x0 + s - mOuter}`,
        `V ${y0 + s - mOuter}`,
        `H ${x0 + mOuter}`,
        "Z",
      ].join(" ");
      const innerPath = [
        `M ${x0 + mInner} ${y0 + mInner}`,
        `H ${x0 + s - mInner}`,
        `V ${y0 + s - mInner}`,
        `H ${x0 + mInner}`,
        "Z",
      ].join(" ");
      return `<path d="${outerPath} ${innerPath}" fill="${fill}" fill-rule="evenodd"/>`;
    }
    return null;
  };

  const drawModule = (x, y, fill) => {
    const cx = x + module / 2;
    const cy = y + module / 2;
    const r = module * 0.65;
    if (dotType === "square") return drawRect(x, y, module, module, fill);
    if (dotType === "dot" || dotType === "dots") return drawCircle(cx, cy, r, fill);
    if (dotType === "rounded") return drawRect(x, y, module, module, fill, module * 0.25);
    if (dotType === "extra-rounded") return drawRect(x, y, module, module, fill, module * 0.5);
    if (dotType === "classy")
      return drawAsymRoundRect(
        x,
        y,
        module,
        module,
        module * 0.42,
        module * 0.14,
        module * 0.42,
        module * 0.14,
        fill
      );
    if (dotType === "classy-rounded")
      return drawAsymRoundRect(
        x,
        y,
        module,
        module,
        module * 0.5,
        module * 0.2,
        module * 0.5,
        module * 0.2,
        fill
      );
    if (dotType === "circle") return drawCircle(cx, cy, r, fill);
    if (dotType === "diamond") return drawDiamond(cx, cy, r, fill);
    if (dotType === "triangle") return drawTriangle(cx, cy, r, fill);
    if (dotType === "multi-triangle") return drawMultiTriangle(x, y, module, module, fill);
    if (dotType === "hexagon") return drawHexagon(cx, cy, r, fill);
    if (dotType === "star") return drawStar(cx, cy, r, fill);
    if (dotType === "octagon") return drawOctagon(cx, cy, r, fill);
    if (dotType === "plus") return drawPlus(cx, cy, r, fill);
    if (dotType === "x") return drawX(cx, cy, r, fill);
    if (dotType === "ring") return drawRing(cx, cy, r, fill);
    if (dotType === "droplet") return drawDroplet(cx, cy, r, fill);
    if (dotType === "heart") return drawHeart(x, y, module, module, fill);
    if (dotType === "spade") return drawSpade(x, y, module, module, fill);
    if (dotType === "club") return drawClub(x, y, module, module, fill);
    if (dotType === "gem") return drawGem(x, y, module, module, fill);
    if (dotType === "shield") return drawShield(x, y, module, module, fill);
    if (dotType === "leaf") return drawLeaf(x, y, module, module, fill);
    if (dotType === "rounded-square") return drawRect(x, y, module, module, fill, module * 0.28);
    if (dotType === "pill") return drawPill(x, y, module, module, fill);
    if (dotType === "sparkle") return drawSparkle(cx, cy, r, fill);
    return drawRect(x, y, module, module, fill);
  };

  const eyeFrameFill = cornerSquareColor || dotColor || "#000000";
  const eyeBallFill = cornerDotColor || dotColor || "#000000";

  const drawEye = (topRow, leftCol) => {
    const x0 = offset + (leftCol + quiet) * module;
    const y0 = offset + (topRow + quiet) * module;
    const outer = 7 * module;
    const inner = 3 * module;
    const pad = 2 * module;

    const frameType = cornerSquareType || "square";
    const ballType = cornerDotType || "square";

    const frame = () => {
      const cx = x0 + outer / 2;
      const cy = y0 + outer / 2;
      if (
        frameType === "heart" ||
        frameType === "diamond" ||
        frameType === "hexagon" ||
        frameType === "circle" ||
        frameType === "ring" ||
        frameType === "cut" ||
        frameType === "inset" ||
        frameType === "double"
      ) {
        const shape = drawEyeFrameShape(frameType, x0, y0, outer, eyeFrameFill);
        if (shape) return shape;
      }
      if (frameType === "dot") return drawCircle(cx, cy, outer / 2, eyeFrameFill);
      if (frameType === "rounded") return drawRect(x0, y0, outer, outer, eyeFrameFill, outer * 0.18);
      if (frameType === "extra-rounded")
        return drawRect(x0, y0, outer, outer, eyeFrameFill, outer * 0.35);
      if (frameType === "classy")
        return drawAsymRoundRect(
          x0,
          y0,
          outer,
          outer,
          outer * 0.42,
          outer * 0.14,
          outer * 0.42,
          outer * 0.14,
          eyeFrameFill
        );
      if (frameType === "classy-rounded")
        return drawAsymRoundRect(
          x0,
          y0,
          outer,
          outer,
          outer * 0.48,
          outer * 0.22,
          outer * 0.48,
          outer * 0.22,
          eyeFrameFill
        );
      if (frameType === "dots") {
        const base = drawRect(x0, y0, outer, outer, eyeFrameFill, outer * 0.22);
        const d = outer * 0.12;
        const rr = d * 0.55;
        const dotsOverlay = [
          drawCircle(x0 + d, y0 + d, rr, eyeFrameFill),
          drawCircle(x0 + outer - d, y0 + d, rr, eyeFrameFill),
          drawCircle(x0 + outer - d, y0 + outer - d, rr, eyeFrameFill),
          drawCircle(x0 + d, y0 + outer - d, rr, eyeFrameFill),
        ].join("");
        return base + dotsOverlay;
      }
      if (frameType === "cut") {
        const k = outer * 0.18;
        const pts = [
          `${x0 + k},${y0}`,
          `${x0 + outer - k},${y0}`,
          `${x0 + outer},${y0 + k}`,
          `${x0 + outer},${y0 + outer - k}`,
          `${x0 + outer - k},${y0 + outer}`,
          `${x0 + k},${y0 + outer}`,
          `${x0},${y0 + outer - k}`,
          `${x0},${y0 + k}`,
        ].join(" ");
        return `<polygon points="${pts}" fill="${eyeFrameFill}"/>`;
      }
      if (frameType === "inset") return drawRect(x0, y0, outer, outer, eyeFrameFill, outer * 0.22);
      if (frameType === "double") {
        const base = drawRect(x0, y0, outer, outer, eyeFrameFill, outer * 0.18);
        const d = outer * 0.14;
        const rr = d * 0.45;
        const dotsOverlay = [
          drawCircle(x0 + d, y0 + d, rr, eyeFrameFill),
          drawCircle(x0 + outer - d, y0 + d, rr, eyeFrameFill),
          drawCircle(x0 + outer - d, y0 + outer - d, rr, eyeFrameFill),
          drawCircle(x0 + d, y0 + outer - d, rr, eyeFrameFill),
        ].join("");
        return base + dotsOverlay;
      }
      return drawRect(x0, y0, outer, outer, eyeFrameFill);
    };

    const frameCutout = () => {
      const bg = bgColor || "#ffffff";
      const inset = frameType === "inset" ? module * 1.5 : module;
      const innerOuter = outer - 2 * inset;
      const ix0 = x0 + inset;
      const iy0 = y0 + inset;

      if (
        frameType === "heart" ||
        frameType === "diamond" ||
        frameType === "hexagon" ||
        frameType === "circle" ||
        frameType === "ring"
      ) {
        if (frameType === "ring") {
          const innerShape = drawEyeFrameShape("circle", ix0, iy0, innerOuter, bg);
          if (innerShape) return innerShape;
        } else {
          const innerShape = drawEyeFrameShape(frameType, ix0, iy0, innerOuter, bg);
          if (innerShape) return innerShape;
        }
      }

      return drawRect(
        ix0,
        iy0,
        innerOuter,
        innerOuter,
        bg,
        frameType === "inset" ? outer * 0.12 : 0
      );
    };

    const drawBallShape = (bx, by, bw, fill, type) => {
      const cx = bx + bw / 2;
      const cy = by + bw / 2;
      const rr = bw * 0.45;
      if (type === "square") return drawRect(bx, by, bw, bw, fill);
      if (type === "dot" || type === "dots") return drawCircle(cx, cy, rr, fill);
      if (type === "rounded") return drawRect(bx, by, bw, bw, fill, bw * 0.25);
      if (type === "extra-rounded") return drawRect(bx, by, bw, bw, fill, bw * 0.5);
      if (type === "classy")
        return drawAsymRoundRect(bx, by, bw, bw, bw * 0.42, bw * 0.14, bw * 0.42, bw * 0.14, fill);
      if (type === "classy-rounded")
        return drawAsymRoundRect(bx, by, bw, bw, bw * 0.5, bw * 0.2, bw * 0.5, bw * 0.2, fill);
      if (type === "circle") return drawCircle(cx, cy, rr, fill);
      if (type === "diamond") return drawDiamond(cx, cy, rr, fill);
      if (type === "triangle") return drawTriangle(cx, cy, rr, fill);
      if (type === "multi-triangle") return drawMultiTriangle(bx, by, bw, bw, fill);
      if (type === "hexagon") return drawHexagon(cx, cy, rr, fill);
      if (type === "star") return drawStar(cx, cy, rr, fill);
      if (type === "octagon") return drawOctagon(cx, cy, rr, fill);
      if (type === "plus") return drawPlus(cx, cy, rr, fill);
      if (type === "x") return drawX(cx, cy, rr, fill);
      if (type === "ring") return drawRing(cx, cy, rr, fill);
      if (type === "droplet") return drawDroplet(cx, cy, rr, fill);
      if (type === "heart") return drawHeart(bx, by, bw, bw, fill);
      if (type === "spade") return drawSpade(bx, by, bw, bw, fill);
      if (type === "club") return drawClub(bx, by, bw, bw, fill);
      if (type === "gem") return drawGem(bx, by, bw, bw, fill);
      if (type === "shield") return drawShield(bx, by, bw, bw, fill);
      if (type === "leaf") return drawLeaf(bx, by, bw, bw, fill);
      if (type === "rounded-square") return drawRect(bx, by, bw, bw, fill, bw * 0.28);
      if (type === "pill") return drawPill(bx, by, bw, bw, fill);
      if (type === "sparkle") return drawSparkle(cx, cy, rr, fill);
      return drawRect(bx, by, bw, bw, fill);
    };

    const ball = () => {
      const x = x0 + pad;
      const y = y0 + pad;
      const w = inner;
      return drawBallShape(x, y, w, eyeBallFill, ballType);
    };

    svgParts.push(frame());
    svgParts.push(frameCutout());
    svgParts.push(ball());
  };

  drawEye(0, 0);
  drawEye(0, count - 7);
  drawEye(count - 7, 0);

  const fill = dotColor || "#000000";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!qr.isDark(r, c)) continue;
      if (isInFinder(r, c)) continue;
      const x = offset + (c + quiet) * module;
      const y = offset + (r + quiet) * module;
      svgParts.push(drawModule(x, y, fill));
    }
  }

  // Center logo overlay (optional).
  // Use a small background plate so the logo doesn't collide with modules.
  if (logo) {
    const plateFill = bgColor || "#ffffff";
    const qrLeft = offset;
    const qrTop = offset;
    const qrSize = actualSize;
    const maxLogo = qrSize * 0.24; // keep conservative for scan reliability
    const pad = Math.max(6, qrSize * 0.03);
    const plate = maxLogo + pad * 2;
    const cx = qrLeft + qrSize / 2;
    const cy = qrTop + qrSize / 2;
    const px = cx - plate / 2;
    const py = cy - plate / 2;
    const rx = Math.max(6, plate * 0.18);
    svgParts.push(`<rect x="${px}" y="${py}" width="${plate}" height="${plate}" rx="${rx}" ry="${rx}" fill="${plateFill}"/>`);

    const lx = cx - maxLogo / 2;
    const ly = cy - maxLogo / 2;
    // Use both href and xlink:href for broad SVG support.
    svgParts.push(
      `<image x="${lx}" y="${ly}" width="${maxLogo}" height="${maxLogo}" href="${logo}" xlink:href="${logo}" preserveAspectRatio="xMidYMid meet"/>`
    );
  }

  if (outlineShape !== "square" && outlineShape !== "square-border") {
    const decoColor = dotColor || "#000000";
    const qrLeft = offset;
    const qrTop = offset;
    const qrRight = offset + actualSize;
    const qrBottom = offset + actualSize;
    const innerPad = module * 0.05;
    for (let py = 0; py < size; py += module) {
      for (let px = 0; px < size; px += module) {
        const cx = px + module / 2;
        const cy = py + module / 2;
        const insideQrBlock =
          cx >= qrLeft + innerPad && cx < qrRight - innerPad && cy >= qrTop + innerPad && cy < qrBottom - innerPad;
        if (insideQrBlock) continue;
        if (Math.random() < 0.35) svgParts.push(drawModule(px, py, decoColor));
      }
    }
  }

  if (outlineShape !== "square") {
    if (outlineShape !== "square-border") svgParts.push("</g>");

    const s = size;
    const strokeW =
      typeof qrOutlineThickness === "number" && qrOutlineThickness > 0
        ? qrOutlineThickness
        : Math.max(1, Math.floor(size / 120));
    const dash = qrOutlineDasharray && qrOutlineDasharray !== "0" ? ` stroke-dasharray="${qrOutlineDasharray}"` : "";
    const strokeAttr = `fill="none" stroke="${outlineColor}" stroke-width="${strokeW}"${dash}`;

    if (outlineShape === "square-border") {
      // Draw the frame around the *actual QR bounds*, not the full canvas. SVG strokes
      // are centered on the path — path inset from canvas made half the stroke sit on
      // top of modules when the QR was smaller/centered (shapeScale & offset).
      const qrLeft = offset;
      const qrTop = offset;
      const qrW = actualSize;
      const qrH = actualSize;
      const halfStroke = strokeW / 2;
      // Space between QR modules and inner edge of border ink (stroke is centered on path).
      const gap = Math.max(1.5, module * 0.55);
      const expandDesired = halfStroke + gap;
      const expandMax = Math.min(
        qrLeft - halfStroke,
        s - halfStroke - qrLeft - qrW,
        qrTop - halfStroke,
        s - halfStroke - qrTop - qrH
      );
      const expand = Math.max(
        halfStroke * 0.5,
        Math.min(expandDesired, Math.max(0, expandMax))
      );
      const bx = qrLeft - expand;
      const by = qrTop - expand;
      const bw = qrW + 2 * expand;
      const bh = qrH + 2 * expand;
      const corner = Math.max(2, Math.min(bw, bh) * 0.08);
      svgParts.push(
        `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${corner}" ry="${corner}" ${strokeAttr}/>`
      );
    } else if (outlineShape === "circle") {
      svgParts.push(`<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - strokeW / 2}" ${strokeAttr}/>`);
    } else if (outlineShape === "rounded") {
      const baseRound = typeof qrOutlineRound === "number" ? qrOutlineRound : 0.15;
      const rx = Math.max(2, (s - strokeW) * baseRound);
      svgParts.push(
        `<rect x="${strokeW / 2}" y="${strokeW / 2}" width="${s - strokeW}" height="${s - strokeW}" rx="${rx}" ry="${rx}" ${strokeAttr}/>`
      );
    } else if (outlineShape === "diamond") {
      // Keep the diamond anchored to the canvas. Use halfStroke inset so the outer half of
      // the stroke stays inside the viewBox and increasing thickness grows mostly outward.
      const d = strokeW / 2;
      svgParts.push(
        `<polygon points="${s / 2},${d} ${s - d},${s / 2} ${s / 2},${s - d} ${d},${s / 2}" ${strokeAttr}/>`
      );
    } else if (outlineShape === "heart") {
      const sx = s / 16;
      const sy = s / 16;
      const p = (px, py) => `${px * sx},${py * sy}`;
      const heartD = `M ${p(1.24264, 8.24264)} L ${p(8, 15)} L ${p(
        14.7574,
        8.24264
      )} C ${p(15.553, 7.44699)} ${p(16, 6.36786)} ${p(
        16,
        5.24264
      )} V ${5.05234 * sy} C ${p(16, 2.8143)} ${p(14.1857, 1)} ${p(
        11.9477,
        1
      )} C ${p(10.7166, 1)} ${p(9.55233, 1.55959)} ${p(
        8.78331,
        2.52086
      )} L ${p(8, 3.5)} L ${p(7.21669, 2.52086)} C ${p(
        6.44767,
        1.55959
      )} ${p(5.28338, 1)} ${p(4.05234, 1)} C ${p(
        1.8143,
        1
      )} ${p(0, 2.8143)} ${p(0, 5.05234)} V ${5.24264 * sy} C ${p(
        0,
        6.36786
      )} ${p(0.44699, 7.44699)} ${p(1.24264, 8.24264)} Z`;
      // Inset the heart so thicker strokes don't overflow the viewBox.
      // (Other shapes explicitly inset by strokeW/2; do the same via a uniform transform.)
      const inset = strokeW / 2;
      const scale = Math.max(0, (s - strokeW) / s);
      svgParts.push(
        `<path d="${heartD}" transform="translate(${inset} ${inset}) scale(${scale})" ${strokeAttr}/>`
      );
    } else if (outlineShape === "chat") {
      const r = s * 0.16;
      const bodyWidth = s * 0.82;
      const bodyHeight = s * 0.74;
      const bodyX = (s - bodyWidth) / 2;
      const bodyY = (s - bodyHeight) / 2;
      const tailWidth = s * 0.16;
      const tailHeight = s * 0.14;
      const tailX = bodyX + bodyWidth * 0.55;
      const tailY = bodyY + bodyHeight;
      const d = [
        `M ${bodyX + r} ${bodyY}`,
        `H ${bodyX + bodyWidth - r}`,
        `Q ${bodyX + bodyWidth} ${bodyY} ${bodyX + bodyWidth} ${bodyY + r}`,
        `V ${bodyY + bodyHeight - r}`,
        `Q ${bodyX + bodyWidth} ${bodyY + bodyHeight} ${bodyX + bodyWidth - r} ${bodyY + bodyHeight}`,
        `L ${tailX + tailWidth} ${bodyY + bodyHeight}`,
        `L ${tailX + tailWidth * 0.55} ${tailY + tailHeight}`,
        `L ${tailX} ${bodyY + bodyHeight}`,
        `H ${bodyX + r}`,
        `Q ${bodyX} ${bodyY + bodyHeight} ${bodyX} ${bodyY + bodyHeight - r}`,
        `V ${bodyY + r}`,
        `Q ${bodyX} ${bodyY} ${bodyX + r} ${bodyY}`,
        "Z",
      ].join(" ");
      svgParts.push(`<path d="${d}" ${strokeAttr}/>`);
    } else if (outlineShape === "star") {
      const scale = s / 24;
      const p = (px, py) => `${px * scale},${py * scale}`;
      const dStar = [
        `M ${p(9.15316, 5.40838)}`,
        `C ${p(10.4198, 3.13613)} ${p(11.0531, 2)} ${p(12, 2)}`,
        `C ${p(12.9469, 2)} ${p(13.5802, 3.13612)} ${p(14.8468, 5.40837)}`,
        `L ${p(15.1745, 5.99623)}`,
        `C ${p(15.5345, 6.64193)} ${p(15.7144, 6.96479)} ${p(15.9951, 7.17781)}`,
        `C ${p(16.2757, 7.39083)} ${p(16.6251, 7.4699)} ${p(17.3241, 7.62805)}`,
        `L ${p(17.9605, 7.77203)}`,
        `C ${p(20.4201, 8.32856)} ${p(21.65, 8.60682)} ${p(21.9426, 9.54773)}`,
        `C ${p(22.2352, 10.4886)} ${p(21.3968, 11.4691)} ${p(19.7199, 13.4299)}`,
        `L ${p(19.2861, 13.9372)}`,
        `C ${p(18.8096, 14.4944)} ${p(18.5713, 14.773)} ${p(18.4641, 15.1177)}`,
        `C ${p(18.357, 15.4624)} ${p(18.393, 15.8341)} ${p(18.465, 16.5776)}`,
        `L ${p(18.5306, 17.2544)}`,
        `C ${p(18.7841, 19.8706)} ${p(18.9109, 21.1787)} ${p(18.1449, 21.7602)}`,
        `C ${p(17.3788, 22.3417)} ${p(16.2273, 21.8115)} ${p(13.9243, 20.7512)}`,
        `L ${p(13.3285, 20.4768)}`,
        `C ${p(12.6741, 20.1755)} ${p(12.3469, 20.0248)} ${p(12, 20.0248)}`,
        `C ${p(11.6531, 20.0248)} ${p(11.3259, 20.1755)} ${p(10.6715, 20.4768)}`,
        `L ${p(10.0757, 20.7512)}`,
        `C ${p(7.77268, 21.8115)} ${p(6.62118, 22.3417)} ${p(5.85515, 21.7602)}`,
        `C ${p(5.08912, 21.1787)} ${p(5.21588, 19.8706)} ${p(5.4694, 17.2544)}`,
        `L ${p(5.53498, 16.5776)}`,
        `C ${p(5.60703, 15.8341)} ${p(5.64305, 15.4624)} ${p(5.53586, 15.1177)}`,
        `C ${p(5.42868, 14.773)} ${p(5.19043, 14.4944)} ${p(4.71392, 13.9372)}`,
        `L ${p(4.2801, 13.4299)}`,
        `C ${p(2.60325, 11.4691)} ${p(1.76482, 10.4886)} ${p(2.05742, 9.54773)}`,
        `C ${p(2.35002, 8.60682)} ${p(3.57986, 8.32856)} ${p(6.03954, 7.77203)}`,
        `L ${p(6.67589, 7.62805)}`,
        `C ${p(7.37485, 7.4699)} ${p(7.72433, 7.39083)} ${p(8.00494, 7.17781)}`,
        `C ${p(8.28555, 6.96479)} ${p(8.46553, 6.64194)} ${p(8.82547, 5.99623)}`,
        `L ${p(9.15316, 5.40838)}`,
        "Z",
      ].join(" ");
      svgParts.push(`<path d="${dStar}" ${strokeAttr}/>`);
    }
  }

  svgParts.push(`</svg>`);
  return svgParts.join("");
}

