import React, { useContext } from "react";
import { QRContext } from "../../Context/QRContext";

function QRColor() {
  const { updateQRProps, qrProps } = useContext(QRContext);

  // Keep only ONE "black" swatch. Avoid near-black shades that look the same.
  const colors = [
    "#7c3aed", // violet
    "#6366f1", // indigo
    "#2563eb", // blue
    "#06b6d4", // cyan
    "#16a34a", // green
    "#eab308", // yellow
    "#ea580c", // orange
    "#dc2626", // red
    "#64748b", // slate
    "#000000", // black (only once)
    "#ffffff", // white
  ];

  const cardClass =
    "w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70";
  const titleClass = "text-sm font-semibold text-slate-900 mb-3";
  const rowLabelClass = "text-sm font-medium text-slate-700";
  const hexClass =
    "rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-mono text-slate-700";
  const pickerClass =
    "w-11 h-11 rounded-xl cursor-pointer border border-slate-200 bg-white p-0 overflow-hidden";

  const Swatch = ({ color, onPick, selected, label }) => (
    <button
      type="button"
      onClick={onPick}
      className={`h-10 w-10 rounded-xl border-2 transition-colors ${
        selected
          ? "border-violet-500 ring-2 ring-violet-400/30"
          : "border-slate-200 hover:border-violet-300"
      }`}
      aria-label={label || `Pick ${color}`}
      title={color}
    >
      <span
        className="block h-full w-full rounded-[10px]"
        style={{ backgroundColor: color }}
      />
    </button>
  );

  const ColorRow = ({ title, value, onChange, presetKey }) => (
    <div className={cardClass}>
      <p className={titleClass}>{title}</p>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={value || "#000000"}
            onChange={(e) => onChange(e.target.value)}
            className={pickerClass}
            aria-label={`${title} picker`}
          />
          <span className={hexClass}>{value}</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {colors.slice(0, 9).map((c) => (
            <Swatch
              key={`${presetKey}-${c}`}
              color={c}
              selected={(value || "").toLowerCase() === c.toLowerCase()}
              onPick={() => onChange(c)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
      <div className={cardClass}>
        <p className={titleClass}>Quick palette</p>
        <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
          {colors.map((c) => (
            <Swatch
              key={`quick-${c}`}
              color={c}
              selected={(qrProps.color || "").toLowerCase() === c.toLowerCase()}
              onPick={() => updateQRProps("color", c)}
              label={`Set dot color to ${c}`}
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Tip: keep dots dark and background light for best scanning.
        </p>
      </div>

      <ColorRow
        title="Dot color"
        value={qrProps.color}
        onChange={(v) => updateQRProps("color", v)}
        presetKey="dot"
      />
      <ColorRow
        title="Eye frame color"
        value={qrProps.cornerSquareColor}
        onChange={(v) => updateQRProps("cornerSquareColor", v)}
        presetKey="eye"
      />
      <ColorRow
        title="Eye ball color"
        value={qrProps.cornerDotColor}
        onChange={(v) => updateQRProps("cornerDotColor", v)}
        presetKey="ball"
      />
      <ColorRow
        title="Background color"
        value={qrProps.bgColor}
        onChange={(v) => updateQRProps("bgColor", v)}
        presetKey="bg"
      />
    </div>
  );
}

export default QRColor;
