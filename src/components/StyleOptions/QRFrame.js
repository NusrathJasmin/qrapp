import React, { useContext, useMemo } from "react";
import { QRContext } from "../../Context/QRContext";
import defaultFrameSvg from "../../assets/Frames/QR Code Frame.svg";
import defaultFrameSvg2 from "../../assets/Frames/QR Code 2.svg";
import defaultFrameSvg3 from "../../assets/Frames/QR Code 1.svg";
import defaultFrameSvg4 from "../../assets/Frames/QR Code 3.svg";
import defaultFrameSvg5 from "../../assets/Frames/QR Code 4.svg";
import defaultFrameSvg6 from "../../assets/Frames/QR Code 5.svg";
import defaultFrameSvg7 from "../../assets/Frames/QR Code 6.svg";
import defaultFrameSvg8 from "../../assets/Frames/QR Code 7.svg";
import defaultFrameSvg9 from "../../assets/Frames/QR Code 8.svg";

/** Baseline when picking a frame; matches `initialQRProps` in `QRContext`. */
const FRAME_GEOMETRY_DEFAULTS = {
  frameQrInsetRatio: 0.18,
  frameQrOffsetX: 0,
  frameQrOffsetY: 0,
  frameQrScale: 1.1,
};

/**
 * Each option can override placement. Omitted keys fall back to FRAME_GEOMETRY_DEFAULTS.
 * Optional `qrPreviewSize` (px) overrides the preview size from `Simple.js` when set.
 */
export const QR_FRAME_OPTIONS = [
  {
    id: "none",
    label: "Without frame",
    description: "Plain QR only — no decorative SVG border.",
    url: "",
  },
  {
    id: "classic",
    label: "Classic border",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg,
    frameQrInsetRatio: 0.16,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    frameQrScale: 0.9,
    qrPreviewSize: 280,
  },
  {
    id: "qr1",
    label: "QR 1",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg2,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    frameQrScale: 0.82,
    qrPreviewSize: 300,
  },
  {
    id: "qr2",
    label: "QR 2",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg3,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    frameQrScale: 0.85,
    qrPreviewSize: 280,
  },
  {
    id: "qr3",
    label: "QR 3",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg4,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    frameQrScale: 0.8,
    qrPreviewSize: 280,
  },
  {
    id: "qr4",
    label: "QR 4",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg5,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: -0.05,
    frameQrScale: 1.2,
    qrPreviewSize: 300,
  },
  {
    id: "qr5",
    label: "QR 5",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg6,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: -0.1,
    frameQrScale: 1.1,
    qrPreviewSize: 300,
  },
  {
    id: "qr6",
    label: "QR 6",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg7,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    frameQrScale: 1,
    qrPreviewSize: 300,
  },
  {
    id: "qr7",
    label: "QR 7",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg8,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    frameQrScale: 1,
    qrPreviewSize: 300,
  },
  {
    id: "qr8",
    label: "QR 8",
    description: "Rounded frame around the QR (SVG overlay).",
    url: defaultFrameSvg9,
    frameQrInsetRatio: 0.2,
    frameQrOffsetX: 0,
    frameQrOffsetY: -0.025,
    frameQrScale: 1,
    qrPreviewSize: 280,
  },
];

function QRFrame() {
  const { replaceQrProps, qrProps } = useContext(QRContext);
  const currentUrl = qrProps.frameSvgUrl || "";

  const applyFrameOption = (opt) => {
    replaceQrProps({
      frameSvgUrl: opt.url,
      ...FRAME_GEOMETRY_DEFAULTS,
      ...(typeof opt.frameQrInsetRatio === "number"
        ? { frameQrInsetRatio: opt.frameQrInsetRatio }
        : {}),
      ...(typeof opt.frameQrScale === "number" ? { frameQrScale: opt.frameQrScale } : {}),
      ...(typeof opt.frameQrOffsetX === "number" ? { frameQrOffsetX: opt.frameQrOffsetX } : {}),
      ...(typeof opt.frameQrOffsetY === "number" ? { frameQrOffsetY: opt.frameQrOffsetY } : {}),
      qrPreviewSize: typeof opt.qrPreviewSize === "number" ? opt.qrPreviewSize : null,
    });
  };

  const activeOption = useMemo(() => {
    return (
      QR_FRAME_OPTIONS.find((f) => (f.url || "") === currentUrl) ||
      (currentUrl
        ? { id: "custom", label: "Custom or saved frame", description: null, url: currentUrl }
        : QR_FRAME_OPTIONS[0])
    );
  }, [currentUrl]);

  const cardClass =
    "w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70";
  const titleClass = "text-sm font-semibold text-slate-900 mb-2";

  const clearFrame = () =>
    replaceQrProps({
      frameSvgUrl: "",
      ...FRAME_GEOMETRY_DEFAULTS,
      qrPreviewSize: null,
    });

  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
     
      <div className={cardClass}>
        <p className={titleClass}>Choose a frame</p>
        <p className="text-xs text-slate-500 mb-4">
          Frames are drawn as an SVG behind your QR. Pick &quot;Without frame&quot; anytime
          for a standard square code.
        </p>
        <div className="grid grid-cols-5 gap-3 md:gap-4 mt-5">
          {QR_FRAME_OPTIONS.map((opt) => {
            const isActive = (opt.url || "") === currentUrl;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => applyFrameOption(opt)}
                // className={`group flex items-center justify-center rounded-2xl border-[1.5px] p-3 bg-white/90 transition-all ${
                //   isActive
                //     ? "border-violet-500 bg-violet-50 ring-2 ring-violet-400/25 shadow-sm"
                //     : "border-slate-200 hover:border-violet-300 hover:bg-violet-50/60"
                // }`}
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border-1 border-slate-900 bg-white flex items-center justify-center">
                  {opt.url ? (
                    <img
                      src={opt.url}
                      alt=""
                      className="max-h-full max-w-full object-contain"
                      draggable={false}
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-md border-2 border-dashed border-slate-300" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default QRFrame;
