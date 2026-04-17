import { useEffect } from "react";
import { authAxios } from "../../../axiosInstance";
import { computeFrameSlot, computeFramedQrTransform } from "./frameQrLayout";
import { buildQrSvg } from "./qrSvgBuilder";
import { extractSvgInner, extractSvgViewBox } from "./svgUtils";

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

async function fetchUrlAsDataUrlForRaster(url) {
  const s = String(url || "").trim();
  if (!s || /^data:/i.test(s)) return s;
  try {
    const res = await fetch(s, {
      credentials: "include",
      mode: "cors",
      cache: "force-cache",
    });
    if (res.ok) return await blobToDataUrl(await res.blob());
  } catch {
    /* try axios */
  }
  try {
    const { data } = await authAxios.get(s, { responseType: "blob" });
    if (data instanceof Blob) return await blobToDataUrl(data);
  } catch {
    /* keep original */
  }
  return s;
}

/**
 * PNG/JPEG rasterization loads the SVG as a blob URL; embedded image URLs often
 * omit CORS or fail to decode, so logo/bg disappear. Inline as data URLs for export only.
 */
export async function inlineQrRasterAssetsForExport(qrProps) {
  const p = qrProps || {};
  const logo = p.logo;
  const bgImage = p.bgImage;
  const [logoInlined, bgInlined] = await Promise.all([
    logo ? fetchUrlAsDataUrlForRaster(logo) : Promise.resolve(logo),
    bgImage ? fetchUrlAsDataUrlForRaster(bgImage) : Promise.resolve(bgImage),
  ]);
  return { ...p, logo: logoInlined || "", bgImage: bgInlined || "" };
}

/** Build SVG string suitable for canvas rasterization (logo/bg as data URLs). */
export async function buildExportSvgStringForRaster({
  size,
  qrProps,
  frameSvgUrl,
  frameLayout,
}) {
  const inlined = await inlineQrRasterAssetsForExport(qrProps);
  return buildExportSvgString({
    size,
    qrProps: inlined,
    frameSvgUrl,
    frameLayout,
  });
}

export async function buildExportSvgString({ size, qrProps, frameSvgUrl, frameLayout }) {
  if (!frameSvgUrl) return buildQrSvg({ size, ...qrProps });

  const res = await fetch(frameSvgUrl, { cache: "force-cache" });
  const frameText = await res.text();
  const vb = extractSvgViewBox(frameText) || { x: 0, y: 0, w: size, h: size };
  const frameInner = extractSvgInner(frameText);

  const slot = computeFrameSlot(vb, frameLayout);
  const qrBase = 1000;
  const qrInner = extractSvgInner(buildQrSvg({ size: qrBase, ...qrProps }));

  const { scale, tx, ty } = computeFramedQrTransform(
    slot,
    qrBase,
    frameLayout?.frameQrScale
  );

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

export async function svgToRasterObjectUrl({ svgString, size, mimeType, backgroundColor }) {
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

export function downloadUrl({ url, filename }) {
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
  frameLayout,
  format = "png",
}) {
  useEffect(() => {
    if (!download) return;

    (async () => {
      let svgString;
      try {
        if (format === "svg") {
          svgString = await buildExportSvgString({
            size,
            qrProps,
            frameSvgUrl,
            frameLayout,
          });
        } else {
          svgString = await buildExportSvgStringForRaster({
            size,
            qrProps,
            frameSvgUrl,
            frameLayout,
          });
        }
      } catch {
        try {
          svgString =
            format === "svg"
              ? buildQrSvg({ size, ...qrProps })
              : await buildExportSvgStringForRaster({ size, qrProps, frameSvgUrl: "" });
        } catch {
          svgString = buildQrSvg({ size, ...qrProps });
        }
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
  }, [download, setDownload, size, qrProps, frameSvgUrl, frameLayout, format]);
}

