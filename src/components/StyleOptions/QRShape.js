import React, { useContext } from "react";
import { QRContext } from "../../Context/QRContext";
import SelectField from "../ui/SelectField";

function QRShape() {
  const { qrProps, updateQRProps } = useContext(QRContext);
  const outlineColor = qrProps.qrOutlineColor ?? "#000000";

  const shapes = [
    { id: "square", label: "No outline" },
    { id: "square-border", label: "Square border" },
    { id: "circle", label: "Circle outline" },
    { id: "diamond", label: "Diamond outline" },
    { id: "heart", label: "Heart outline" },
    { id: "star", label: "Star outline" },
    { id: "chat", label: "Chat bubble" },
    
  ];

  const cardClass =
    "w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70";
  const titleClass = "text-sm font-semibold text-slate-900 mb-2";
  const helperClass = "text-xs text-slate-500 mb-4";

  const handleClick = (shapeId) => {
    updateQRProps("qrOutlineShape", shapeId);
  };

  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
      <div className={cardClass}>
        <p className="text-sm font-semibold text-slate-800 mb-2">
          Outline shapes
        </p>
        <p className={helperClass}>
          Wrap your QR in different outline silhouettes while keeping the same
          body dots and colors.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
          {shapes.map((shape) => {
            const isActive = qrProps.qrOutlineShape === shape.id;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => handleClick(shape.id)}
                className={`group flex flex-col items-center justify-center rounded-2xl border-[1.5px] p-2.5 md:p-3 bg-white/90 backdrop-blur-sm transition-all ${
                  isActive
                    ? "border-violet-500 bg-violet-50 ring-2 ring-violet-400/25 shadow-sm"
                    : "border-slate-200 hover:border-violet-300 hover:bg-violet-50/60"
                }`}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center overflow-hidden rounded-xl bg-slate-50 text-[11px] md:text-xs text-slate-600">
                  {shape.label}
                </div>
                <span className="mt-2 text-[11px] md:text-xs font-medium text-slate-700">
                  {shape.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className={cardClass}>
        <p className={titleClass}>Outline color</p>
        <p className={helperClass}>
          Pick a tone for the border to complement your dot and background
          colors.
        </p>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={outlineColor}
            onChange={(e) => updateQRProps("qrOutlineColor", e.target.value)}
            className="w-9 h-9 rounded-md border border-slate-300 cursor-pointer bg-white"
          />
          {/* <input
            type="text"
            value={outlineColor}
            onChange={(e) => updateQRProps("qrOutlineColor", e.target.value)}
            className="flex-1 text-xs px-2 py-1 border border-slate-300 rounded-md focus:ring-2 focus:ring-violet-400/40 outline-none font-mono"
          /> */}
        </div>
      </div>
      <div className={cardClass}>
        <p className={titleClass}>Outline thickness</p>
        <p className={helperClass}>
          Control how bold or subtle the outline appears around your QR.
        </p>
        <p className="text-xs font-medium text-slate-700 mb-1 flex items-center justify-between">
          <span>Weight</span>
          <span className="text-[10px] text-slate-500">
            {qrProps.qrOutlineThickness ?? 10}px
          </span>
        </p>
        <input
          type="range"
          min="2"
          max="40"
          step="1"
          value={qrProps.qrOutlineThickness ?? 10}
          onChange={(e) =>
            updateQRProps("qrOutlineThickness", Number(e.target.value))
          }
          className="w-full accent-violet-600 cursor-pointer"
        />
      </div>
      <div className={cardClass}>
        <p className={titleClass}>Outline style</p>
        <p className={helperClass}>
          Switch between solid, dashed, or dotted strokes for the frame.
        </p>
        <SelectField
          value={qrProps.qrOutlineDasharray || "0"}
          onChange={(v) => updateQRProps("qrOutlineDasharray", v)}
          options={[
            { value: "0", label: "Solid" },
            { value: "6 4", label: "Dashed" },
            { value: "2 3", label: "Dotted" },
          ]}
        />
      </div>
      <div className={cardClass}>
        <p className={titleClass}>Corner roundness</p>
        <p className={helperClass}>
          Adjust how rounded the corners are for the rounded outline style.
        </p>
        <p className="text-xs font-medium text-slate-700 mb-1 flex items-center justify-between">
          <span>Radius</span>
          <span className="text-[10px] text-slate-500">
            {(qrProps.qrOutlineRound ?? 0.15).toFixed(2)}
          </span>
        </p>
        <input
          type="range"
          min="0"
          max="0.5"
          step="0.02"
          value={qrProps.qrOutlineRound ?? 0.15}
          onChange={(e) =>
            updateQRProps("qrOutlineRound", Number(e.target.value))
          }
          className="w-full accent-violet-600 cursor-pointer"
        />
      </div>
    </div>
  );
}

export default QRShape;
