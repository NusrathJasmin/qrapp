export function extractSvgDoc(svgString) {
  try {
    const parser = new DOMParser();
    return parser.parseFromString(svgString, "image/svg+xml");
  } catch {
    return null;
  }
}

export function extractSvgInner(svgString) {
  const doc = extractSvgDoc(svgString);
  const svgEl = doc?.querySelector?.("svg");
  return svgEl?.innerHTML ?? "";
}

export function extractSvgViewBox(svgString) {
  const doc = extractSvgDoc(svgString);
  const svgEl = doc?.querySelector?.("svg");
  const vb = svgEl?.getAttribute?.("viewBox");
  if (!vb) return null;
  const parts = vb.split(/[ ,]+/).map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return null;
  return { x: parts[0], y: parts[1], w: parts[2], h: parts[3] };
}

