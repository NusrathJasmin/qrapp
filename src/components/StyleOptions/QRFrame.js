import React, { useContext, useMemo } from "react";
import { QRContext } from "../../Context/QRContext";
import defaultFrameSvg from "../../assets/Frames/QR Code Frame.svg";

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
  },
];

function QRFrame() {
  const { updateQRProps, qrProps } = useContext(QRContext);
  const currentUrl = qrProps.frameSvgUrl || "";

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

  const clearFrame = () => updateQRProps("frameSvgUrl", "");

  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
     
      <div className={cardClass}>
        <p className={titleClass}>Choose a frame</p>
        <p className="text-xs text-slate-500 mb-4">
          Frames are drawn as an SVG behind your QR. Pick &quot;Without frame&quot; anytime
          for a standard square code.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {QR_FRAME_OPTIONS.map((opt) => {
            const isActive = (opt.url || "") === currentUrl;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateQRProps("frameSvgUrl", opt.url)}
                className={`group flex flex-col items-stretch rounded-2xl border-[1.5px] p-3 bg-white/90 text-left transition-all ${
                  isActive
                    ? "border-violet-500 bg-violet-50 ring-2 ring-violet-400/25 shadow-sm"
                    : "border-slate-200 hover:border-violet-300 hover:bg-violet-50/60"
                }`}
              >
                <div className="flex gap-3">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center">
                    {opt.url ? (
                      <img
                        src={opt.url}
                        alt=""
                        className="max-h-full max-w-full object-contain"
                        draggable={false}
                      />
                    ) : (
                      <span className="text-[10px] font-medium text-slate-500 px-1 text-center">
                        No frame
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 py-0.5">
                    <p className="text-sm font-semibold text-slate-900">{opt.label}</p>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {opt.description}
                    </p>
                  </div>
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
