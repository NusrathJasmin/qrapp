import { useEffect } from "react";
import { buildQrSvg } from "./qrSvgBuilder";
import { extractSvgInner, extractSvgViewBox } from "./svgUtils";

function computeFrameSlot(vb) {
  return {
    x: vb.w * 0.18,
    y: vb.h * 0.18,
    w: vb.w * 0.64,
    h: vb.h * 0.64,
  };
}

async function buildExportSvgString({ size, qrProps, frameSvgUrl }) {
  if (!frameSvgUrl) return buildQrSvg({ size, ...qrProps });

  const res = await fetch(frameSvgUrl, { cache: "force-cache" });
  const frameText = await res.text();
  const vb = extractSvgViewBox(frameText) || { x: 0, y: 0, w: size, h: size };
  const frameInner = extractSvgInner(frameText);

  const slot = computeFrameSlot(vb);
  const qrBase = 1000;
  const qrInner = extractSvgInner(buildQrSvg({ size: qrBase, ...qrProps }));

  const scale = Math.min(slot.w / qrBase, slot.h / qrBase);
  const tx = slot.x + (slot.w - qrBase * scale) / 2;
  const ty = slot.y + (slot.h - qrBase * scale) / 2;

  return `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="${size}" height="${size}"
         viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}"
         preserveAspectRatio="xMidYMid meet">
      <g data-frame="1">${frameInner}</g>
      <g data-qr="1" transform="translate(${tx} ${ty}) scale(${scale})">
        ${qrInner}
      </g>
    </svg>
  `.trim();
}

async function svgToRasterObjectUrl({ svgString, size, mimeType, backgroundColor }) {
  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (backgroundColor) {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, size, size);
    }
    ctx.drawImage(img, 0, 0);
    const pngBlob = await new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), mimeType);
    });
    return URL.createObjectURL(pngBlob);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function downloadUrl({ url, filename }) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function useQrDownload({
  download,
  setDownload,
  size,
  qrProps,
  frameSvgUrl,
  format = "png",
}) {
  useEffect(() => {
    if (!download) return;

    (async () => {
      let svgString;
      try {
        svgString = await buildExportSvgString({ size, qrProps, frameSvgUrl });
      } catch {
        // If frame export fails for any reason, fall back to plain QR export.
        svgString = buildQrSvg({ size, ...qrProps });
      }

      if (format === "svg") {
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        const svgUrl = URL.createObjectURL(svgBlob);
        downloadUrl({ url: svgUrl, filename: "qr-code.svg" });
        setTimeout(() => URL.revokeObjectURL(svgUrl), 0);
        return;
      }

      const mimeType = format === "jpg" ? "image/jpeg" : "image/png";
      const filename = format === "jpg" ? "qr-code.jpg" : "qr-code.png";
      const backgroundColor = format === "jpg" ? "#ffffff" : null;

      try {
        const rasterUrl = await svgToRasterObjectUrl({
          svgString,
          size,
          mimeType,
          backgroundColor,
        });
        downloadUrl({ url: rasterUrl, filename });
        setTimeout(() => URL.revokeObjectURL(rasterUrl), 0);
      } catch {
        // Fallback: download SVG if rasterization fails.
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        const svgUrl = URL.createObjectURL(svgBlob);
        downloadUrl({ url: svgUrl, filename: "qr-code.svg" });
        setTimeout(() => URL.revokeObjectURL(svgUrl), 0);
      }
    })()
      .catch(() => {
        // no-op: download failures should not break UI
      })
      .finally(() => setDownload(false));
  }, [download, setDownload, size, qrProps, frameSvgUrl, format]);
}

