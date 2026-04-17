import React, { useMemo } from "react";
import QrPreviewSvg from "../../components/QRTypes/Simple/QrPreviewSvg";
import { resolveUserMediaFileUrl } from "../../helpers/UrlMaker";
import {
  buildExportSvgStringForRaster,
  svgToRasterObjectUrl,
  downloadUrl,
} from "../../components/QRTypes/Simple/useQrDownload";

function resolveMediaUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^data:/i.test(s) || /^https?:\/\//i.test(s)) return s;
  // App-bundled assets (e.g. /static/media/*.svg) must stay app-relative.
  if (s.startsWith("/static/")) return s;
  // Keep other root-relative URLs unchanged.
  if (s.startsWith("/")) return s;
  return resolveUserMediaFileUrl(s) || s;
}

function mapApiStyleToQrProps(style, data) {
  const s = style || {};
  const bgRaw = s.bg_image;
  const logoRaw = typeof s.logo === "string" ? s.logo.trim() : "";
  return {
    data,
    dotColor: s.dot_color,
    cornerSquareType: s.eye_frame_type,
    cornerSquareColor: s.eye_color,
    cornerDotColor: s.eye_ball_color,
    cornerDotType: s.eye_ball_type,
    bgColor: s.bg_color,
    dotType: s.dot_type,
    logo: logoRaw ? resolveMediaUrl(logoRaw) : "",
    qrOutlineShape: s.qr_outline_shape,
    qrOutlineColor: s.qr_outline_color,
    qrOutlineThickness: s.qr_outline_thickness,
    qrOutlineDasharray: s.qr_outline_dasharray,
    qrOutlineRound: s.qr_outline_round,
    bgImage: typeof bgRaw === "string" ? resolveMediaUrl(bgRaw) : "",
    bgImageFit: s.bg_image_fit,
    bgImageOpacity: s.bg_image_opacity,
  };
}

function normalizeOutlineThicknessForPreview(rawThickness, size) {
  const n = Number(rawThickness);
  if (!Number.isFinite(n) || n <= 0) return rawThickness;
  const basePreviewSize = 260;
  const scaled = n * (Number(size || basePreviewSize) / basePreviewSize);
  return Math.max(1, Number(scaled.toFixed(2)));
}

const QRMaker = ({
  size = 80,
  data,
  style,
  showDownloadButton = false,
  downloadFileName = "qr-code",
}) => {
  const frameSvgUrl = useMemo(() => resolveMediaUrl(style?.frame_svg_url), [style?.frame_svg_url]);

  const frameLayout = useMemo(
    () => ({
      frameQrInsetRatio: style?.frame_qr_inset_ratio,
      frameQrOffsetX: style?.frame_qr_offset_x,
      frameQrOffsetY: style?.frame_qr_offset_y,
      frameQrScale: style?.frame_qr_scale,
    }),
    [
      style?.frame_qr_inset_ratio,
      style?.frame_qr_offset_x,
      style?.frame_qr_offset_y,
      style?.frame_qr_scale,
    ]
  );

  const qrProps = useMemo(() => mapApiStyleToQrProps(style, data), [style, data]);
  const previewQrProps = useMemo(
    () => ({
      ...qrProps,
      qrOutlineThickness: normalizeOutlineThicknessForPreview(qrProps?.qrOutlineThickness, size),
    }),
    [qrProps, size]
  );

  const exportSize = useMemo(() => Math.max(256, size), [size]);

  const handleDownload = async () => {
    const name = (downloadFileName || "qr-code").replace(/[^a-zA-Z0-9-_]/g, "_");
    try {
      let svgString = await buildExportSvgStringForRaster({
        size: exportSize,
        qrProps,
        frameSvgUrl,
        frameLayout,
      });
      const rasterUrl = await svgToRasterObjectUrl({
        svgString,
        size: exportSize,
        mimeType: "image/png",
        backgroundColor: null,
      });
      downloadUrl({ url: rasterUrl, filename: `${name}.png` });
      setTimeout(() => URL.revokeObjectURL(rasterUrl), 0);
    } catch {
      try {
        const svgString = await buildExportSvgStringForRaster({
          size: exportSize,
          qrProps,
          frameSvgUrl: "",
        });
        const rasterUrl = await svgToRasterObjectUrl({
          svgString,
          size: exportSize,
          mimeType: "image/png",
          backgroundColor: null,
        });
        downloadUrl({ url: rasterUrl, filename: `${name}.png` });
        setTimeout(() => URL.revokeObjectURL(rasterUrl), 0);
      } catch {
        /* no-op */
      }
    }
  };

  if (!data || !style) {
    return <p className="text-sm text-slate-500">Loading...</p>;
  }

  return (
    <div className="qr-output flex flex-col items-center gap-3">
      <QrPreviewSvg
        size={size}
        qrProps={previewQrProps}
        frameSvgUrl={frameSvgUrl}
        frameLayout={frameLayout}
      />
      {showDownloadButton && (
        <button
          type="button"
          onClick={handleDownload}
          className="text-sm font-semibold text-violet-600 hover:text-violet-700 border border-violet-300 hover:border-violet-500 rounded-xl px-4 py-2 transition-colors"
        >
          Download QR
        </button>
      )}
    </div>
  );
};

export default QRMaker;
