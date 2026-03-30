import React, { useContext } from "react";
import { QRContext } from "../../Context/QRContext";

/** Renders the exact dot shape for the QR in a 24x24 viewBox (matches Simple.js geometry). */
function DotShapeIcon({ type, className = "w-9 h-9" }) {
  const c = 12;
  const r = 10;
  const props = { viewBox: "0 0 24 24", fill: "currentColor", className };

  switch (type) {
    case "square":
      return <svg {...props}><rect x="2" y="2" width="20" height="20" /></svg>;
    case "dots":
    case "dot":
      return <svg {...props}><circle cx={c} cy={c} r={r} /></svg>;
    case "rounded":
      return <svg {...props}><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /></svg>;
    case "extra-rounded":
      return <svg {...props}><rect x="2" y="2" width="20" height="20" rx="10" ry="10" /></svg>;
    case "classy":
      return (
        <svg {...props}>
          <path d="M2 7 Q2 2 7 2 L17 2 Q22 2 22 7 L22 17 Q22 22 17 22 L7 22 Q2 22 2 17 Z" />
        </svg>
      );
    case "classy-rounded":
      return (
        <svg {...props}>
          <path d="M2 10 Q2 2 10 2 L14 2 Q22 2 22 10 L22 14 Q22 22 14 22 L10 22 Q2 22 2 14 Z" />
        </svg>
      );
    case "circle":
      return <svg {...props}><circle cx={c} cy={c} r={r} /></svg>;
    case "diamond":
      return (
        <svg {...props}>
          <polygon points={`${c},2 ${22},${c} ${c},22 2,${c}`} />
        </svg>
      );
    case "spade":
      return (
        <svg {...props} viewBox="0 0 16 16">
          <path d="M8 0L1.03553 6.96447C0.372492 7.62751 0 8.52678 0 9.46447V9.54584C0 11.4535 1.54648 13 3.45416 13C4.1361 13 4.80278 12.7981 5.37019 12.4199L7.125 11.25L6 15V16H10V15L8.875 11.25L10.6298 12.4199C11.1972 12.7981 11.8639 13 12.5458 13C14.4535 13 16 11.4535 16 9.54584V9.46447C16 8.52678 15.6275 7.62751 14.9645 6.96447L8 0Z" />
        </svg>
      );
    case "club":
      return (
        <svg {...props} viewBox="0 0 16 16">
          <path d="M12 4C12 4.25656 11.9758 4.50748 11.9297 4.75061C11.9531 4.75021 11.9765 4.75 12 4.75C14.2091 4.75 16 6.54086 16 8.75C16 10.9591 14.2091 12.75 12 12.75C10.7347 12.75 9.60658 12.1625 8.87361 11.2454L10 15V16H6V15L7.12639 11.2454C6.39342 12.1625 5.26532 12.75 4 12.75C1.79086 12.75 0 10.9591 0 8.75C0 6.54086 1.79086 4.75 4 4.75C4.02349 4.75 4.04692 4.7502 4.07031 4.75061C4.02415 4.50748 4 4.25656 4 4C4 1.79086 5.79086 0 8 0C10.2091 0 12 1.79086 12 4Z" />
        </svg>
      );
    case "gem":
      return (
        <svg {...props} viewBox="0 0 512 512">
          <polygon points="509.344,159.094 509.344,159.078 428.906,76.625 375.906,159.094" fill="currentColor" />
          <polygon points="188.531,192.547 256,445.063 323.484,192.547" fill="currentColor" />
          <polygon points="198.953,159.094 312.453,159.094 312.453,159.078 254.797,79.625 198.953,159.078" fill="currentColor" />
          <polygon points="344.422,146.188 395.375,66.938 286.906,66.938 344.406,146.188" fill="currentColor" />
          <polygon points="222.844,66.938 116.625,66.938 167.375,145.844" fill="currentColor" />
          <polygon points="83.094,76.625 2.656,159.078 2.656,159.094 136.125,159.094" fill="currentColor" />
          <polygon points="0,192.547 220.313,441.094 220.328,441.125 153.906,192.547" fill="currentColor" />
          <polygon points="358.094,192.547 291.688,441.125 291.703,441.094 512,192.547" fill="currentColor" />
        </svg>
      );
    case "heart":
      return (
        <svg {...props} viewBox="0 0 16 16">
          <path d="M1.24264 8.24264L8 15L14.7574 8.24264C15.553 7.44699 16 6.36786 16 5.24264V5.05234C16 2.8143 14.1857 1 11.9477 1C10.7166 1 9.55233 1.55959 8.78331 2.52086L8 3.5L7.21669 2.52086C6.44767 1.55959 5.28338 1 4.05234 1C1.8143 1 0 2.8143 0 5.05234V5.24264C0 6.36786 0.44699 7.44699 1.24264 8.24264Z" />
        </svg>
      );
    case "triangle":
      return (
        <svg {...props}>
          <polygon points={`${c},2 22,22 2,22`} />
        </svg>
      );
    case "multi-triangle":
      return (
        <svg {...props} viewBox="0 0 48 48">
          <path d="M4 41H44L24 6L4 41Z" fill="currentColor" />
          <path d="M24 6V29.3333M44 41L24 29.3333M4 41L24 29.3333" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "star":
      return (
        <svg {...props}>
          <polygon points="12,2 14.5,9.4 22,10 16,15 18,22 12,18 6,22 8,15 2,10 9.5,9.4" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M12 21.85a2 2 0 0 1-1-.25l-.3-.17A15.17 15.17 0 0 1 3 8.23v-.14a2 2 0 0 1 1-1.75l7-3.94a2 2 0 0 1 2 0l7 3.94a2 2 0 0 1 1 1.75v.14a15.17 15.17 0 0 1-7.72 13.2l-.3.17a2 2 0 0 1-.98.25zm0-17.7L5 8.09v.14a13.15 13.15 0 0 0 6.7 11.45l.3.17.3-.17A13.15 13.15 0 0 0 19 8.23v-.14z" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...props} viewBox="0 0 24 24">
          <path d="M12 2 C4 8 4 16 12 22 C20 16 20 8 12 2 Z" />
        </svg>
      );
    case "hexagon":
      return (
        <svg {...props}>
          <polygon points="6,2 18,2 22,12 18,22 6,22 2,12" />
        </svg>
      );
    case "rounded-square":
      return <svg {...props}><rect x="2" y="2" width="20" height="20" rx="3" ry="3" /></svg>;
    case "octagon":
      return (
        <svg {...props}>
          <polygon points="4,2 20,2 22,4 22,20 20,22 4,22 2,20 2,4" />
        </svg>
      );
    case "plus":
      return (
        <svg {...props}>
          <path d="M10 2 L14 2 L14 10 L22 10 L22 14 L14 14 L14 22 L10 22 L10 14 L2 14 L2 10 L10 10 Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...props}>
          <path d="M2 2 L6 2 L12 10 L18 2 L22 2 L14 12 L22 22 L18 22 L12 14 L6 22 L2 22 L10 12 Z" />
        </svg>
      );
    case "ring":
      return (
        <svg {...props}>
          <path
            fillRule="evenodd"
            d="M12 2 A10 10 0 1 1 12 22 A10 10 0 1 1 12 2 Z M12 6 A6 6 0 1 0 12 18 A6 6 0 1 0 12 6 Z"
          />
        </svg>
      );
    case "droplet":
      return (
        <svg {...props}>
          <path d="M12 2 C18 10 22 14 22 18 C22 22 17 24 12 24 C7 24 2 22 2 18 C2 14 6 10 12 2 Z" />
        </svg>
      );
    case "pill":
      return <svg {...props}><rect x="4" y="6" width="16" height="12" rx="6" ry="6" /></svg>;
    case "sparkle":
      return (
        <svg {...props}>
          <polygon points="12,2 14,8 20,10 14,12 12,22 10,12 4,10 10,8" />
        </svg>
      );
    default:
      return <svg {...props}><rect x="2" y="2" width="20" height="20" /></svg>;
  }
}

/** Renders the eye frame shape as outline only (thick borders, no fill). Size matches Dot Type icons. */
function EyeFrameShapeIcon({ type, className = "w-9 h-9" }) {
  const c = 12;
  const r = 10;
  const strokeWidth = 4;
  const strokeProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinejoin: "round",
    strokeLinecap: "round",
    className,
    style: { fill: "none" },
  };
  const shapeProps = { fill: "none", stroke: "currentColor", strokeWidth, strokeLinejoin: "round", style: { fill: "none" } };

  switch (type) {
    case "square":
      return <svg {...strokeProps}><rect x="3" y="3" width="18" height="18" {...shapeProps} /></svg>;
    case "dot":
      return <svg {...strokeProps}><circle cx={c} cy={c} r={r - 1} {...shapeProps} /></svg>;
    case "rounded":
      return <svg {...strokeProps}><rect x="3" y="3" width="18" height="18" rx="4" ry="4" {...shapeProps} /></svg>;
    case "extra-rounded":
      return <svg {...strokeProps}><rect x="3" y="3" width="18" height="18" rx="8" ry="8" {...shapeProps} /></svg>;
    case "dots":
      return <svg {...strokeProps}><circle cx={c} cy={c} r={r - 1} {...shapeProps} /></svg>;
    case "classy":
      return (
        <svg {...strokeProps}>
          <path d="M2 7 Q2 2 7 2 L17 2 Q22 2 22 7 L22 17 Q22 22 17 22 L7 22 Q2 22 2 17 Z" {...shapeProps} />
        </svg>
      );
    case "classy-rounded":
      return (
        <svg {...strokeProps}>
          <path d="M2 10 Q2 2 10 2 L14 2 Q22 2 22 10 L22 14 Q22 22 14 22 L10 22 Q2 22 2 14 Z" {...shapeProps} />
        </svg>
      );
    case "cut":
      return (
        <svg {...strokeProps}>
          {/* Chamfered square: corners cut 25% (matches Simple.js), inset so stroke fits viewBox */}
          <path d="M7 2 L17 2 L22 7 L22 17 L17 22 L7 22 L2 17 L2 7 Z" {...shapeProps} />
        </svg>
      );
    case "inset":
      return (
        <svg {...strokeProps}>
          <path d="M2 2 H22 V22 H2 Z M6 6 H18 V18 H6 Z" strokeLinejoin="miter" {...shapeProps} />
        </svg>
      );
    case "double":
      return (
        <svg {...strokeProps}>
          <rect x="2" y="2" width="20" height="20" {...shapeProps} />
          <rect x="5" y="5" width="14" height="14" {...shapeProps} />
        </svg>
      );
    case "circle":
      return <svg {...strokeProps}><circle cx={c} cy={c} r={r - 1} {...shapeProps} /></svg>;
    case "diamond":
      return (
        <svg {...strokeProps}>
          <polygon points={`${c},2 22,${c} ${c},22 2,${c}`} {...shapeProps} />
        </svg>
      );
    case "hexagon":
      return (
        <svg {...strokeProps}>
          <polygon points="6,2 18,2 22,12 18,22 6,22 2,12" {...shapeProps} />
        </svg>
      );
    case "ring":
      return (
        <svg {...strokeProps}>
          <circle cx={c} cy={c} r={r - 1} {...shapeProps} />
          <circle cx={c} cy={c} r={r * 0.45} {...shapeProps} />
        </svg>
      );
    default:
      return <svg {...strokeProps}><rect x="3" y="3" width="18" height="18" {...shapeProps} /></svg>;
  }
}



function QRInnerShape() {
  const { qrProps, updateQRProps } = useContext(QRContext);
  const dotTypes = [
    { type: "square" },
    { type: "dots" },
    { type: "rounded" },
    { type: "extra-rounded" },
    { type: "classy" },
    { type: "classy-rounded" },
    { type: "circle" },
    { type: "diamond" },
    { type: "spade" },
    { type: "club" },
    { type: "gem" },
    { type: "heart" },
    { type: "triangle" },
    { type: "multi-triangle" },
    { type: "shield" },
    { type: "leaf" },
    { type: "star" },
    { type: "hexagon" },
    { type: "rounded-square" },
    { type: "octagon" },
    { type: "plus" },
    { type: "x" },
    { type: "ring" },
    { type: "droplet" },
    { type: "pill" },
    { type: "sparkle" },
  ];

  // All types supported by qr-code-styling (README: cornersSquareOptions / cornersDotOptions)
  const cornerSquareTypes = [
    { type: "square", label: "Square" },
    { type: "dot", label: "Dot" },
    { type: "extra-rounded", label: "Extra rounded" },
    { type: "rounded", label: "Rounded" },
    { type: "dots", label: "Dots" },
    { type: "classy", label: "Classy" },
    { type: "classy-rounded", label: "Classy rounded" },
    { type: "cut", label: "Cut corners" },
    { type: "inset", label: "Inset (thick)" },
    { type: "double", label: "Double accent" },
    { type: "circle", label: "Circle frame" },
    { type: "diamond", label: "Diamond frame" },
    { type: "hexagon", label: "Hexagon frame" },
    { type: "ring", label: "Ring frame" },
  ];
  const cornerDotTypes = [
    { type: "square", label: "Square" },
    { type: "dot", label: "Dot" },
    { type: "rounded", label: "Rounded" },
    { type: "dots", label: "Dots" },
    { type: "classy", label: "Classy" },
    { type: "classy-rounded", label: "Classy rounded" },
    { type: "extra-rounded", label: "Extra rounded" },
  ];

  const qrOutlineShapes = [
    { type: "square", label: "Square" },
    { type: "circle", label: "Circle" },
    { type: "rounded", label: "Rounded" },
    { type: "heart", label: "Heart" },
    { type: "diamond", label: "Diamond" },
  ];

  const sectionClass = "w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70";
  const labelClass = "text-sm font-medium text-slate-700 mb-4";
  const sectionTitleClass = "text-sm font-semibold text-slate-900 mb-3";
  const optionClass = (isSelected) =>
    `w-14 h-14 flex items-center justify-center rounded-xl cursor-pointer transition-all border-2 ${
      isSelected
        ? "border-violet-500 bg-violet-50 ring-2 ring-violet-400/30"
        : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/50"
    }`;

  const presets = [
    {
      id: "classic",
      title: "Classic",
      desc: "Square dots + square eyes",
      dotType: "square",
      cornerSquareType: "square",
      cornerDotType: "square",
    },
    {
      id: "rounded",
      title: "Rounded",
      desc: "Soft and modern",
      dotType: "rounded",
      cornerSquareType: "rounded",
      cornerDotType: "rounded",
    },
    {
      id: "extraRounded",
      title: "Extra rounded",
      desc: "More playful corners",
      dotType: "extra-rounded",
      cornerSquareType: "extra-rounded",
      cornerDotType: "extra-rounded",
    },
    {
      id: "dots",
      title: "Dots",
      desc: "Dotted body + eyes",
      dotType: "dots",
      cornerSquareType: "dots",
      cornerDotType: "dots",
    },
    {
      id: "classy",
      title: "Classy",
      desc: "Stylish curvature",
      dotType: "classy",
      cornerSquareType: "classy",
      cornerDotType: "classy",
    },
    {
      id: "classyRounded",
      title: "Classy rounded",
      desc: "Classy + round balls",
      dotType: "classy-rounded",
      cornerSquareType: "classy-rounded",
      cornerDotType: "classy-rounded",
    },
    {
      id: "geometric",
      title: "Geometric",
      desc: "Diamond dots + diamond frame",
      dotType: "diamond",
      cornerSquareType: "diamond",
      cornerDotType: "dot",
    },
    {
      id: "modern",
      title: "Modern",
      desc: "Circle dots + circle frame",
      dotType: "circle",
      cornerSquareType: "circle",
      cornerDotType: "dot",
    },
    {
      id: "playful",
      title: "Playful",
      desc: "Rounded squares + rounded eyes",
      dotType: "rounded-square",
      cornerSquareType: "rounded",
      cornerDotType: "rounded",
    },
    {
      id: "star",
      title: "Star",
      desc: "Star dots + dot eyes",
      dotType: "star",
      cornerSquareType: "dot",
      cornerDotType: "dot",
    },
    {
      id: "love",
      title: "Love",
      desc: "Heart dots + rounded frame",
      dotType: "heart",
      cornerSquareType: "rounded",
      cornerDotType: "rounded",
    },
    {
      id: "minimal",
      title: "Minimal",
      desc: "Ring dots + circle frame",
      dotType: "ring",
      cornerSquareType: "circle",
      cornerDotType: "dot",
    },
  ];

  const applyPreset = (p) => {
    updateQRProps("dotType", p.dotType);
    updateQRProps("cornerSquareType", p.cornerSquareType);
    updateQRProps("cornerDotType", p.cornerDotType);
  };

  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
      <div className={sectionClass}>
        <p className={sectionTitleClass}>Presets</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {presets.map((p) => {
            const selected =
              qrProps.dotType === p.dotType &&
              qrProps.cornerSquareType === p.cornerSquareType &&
              qrProps.cornerDotType === p.cornerDotType;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`text-left rounded-2xl border p-4 transition-colors ${
                  selected
                    ? "border-violet-500 bg-violet-50 ring-2 ring-violet-400/25"
                    : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{p.desc}</p>
                  </div>
                  <span className="text-[11px] font-medium text-violet-700">
                    Apply
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Dot Type (body)</p>
        <div className="flex flex-row flex-wrap gap-3">
          {dotTypes.map((dot) => (
            <div
              key={dot.type}
              className={`${optionClass(qrProps.dotType === dot.type)} text-slate-700`}
              onClick={() => updateQRProps("dotType", dot.type)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && updateQRProps("dotType", dot.type)}
              title={dot.type}
            >
              <DotShapeIcon type={dot.type} />
            </div>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Eye Frame Type</p>
        <div className="flex flex-row flex-wrap gap-3">
          {cornerSquareTypes.map(({ type, label }) => (
            <div
              key={type}
              className={`${optionClass(qrProps.cornerSquareType === type)} text-slate-700`}
              onClick={() => updateQRProps("cornerSquareType", type)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && updateQRProps("cornerSquareType", type)}
              title={label}
            >
              <EyeFrameShapeIcon type={type} />
            </div>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Eye Ball Type</p>
        <div className="flex flex-row flex-wrap gap-3">
          {dotTypes.map((dot) => (
            <div
              key={dot.type}
              className={`${optionClass(qrProps.cornerDotType === dot.type)} text-slate-700`}
              onClick={() => updateQRProps("cornerDotType", dot.type)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && updateQRProps("cornerDotType", dot.type)}
              title={dot.type}
            >
              <DotShapeIcon type={dot.type} />
            </div>
          ))}
        </div>
      </div>

      
    </div>
  );
}

export default QRInnerShape;
