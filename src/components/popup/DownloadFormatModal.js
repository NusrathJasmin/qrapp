import React from "react";
import { Box, Modal } from "@mui/material";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: window.innerWidth <= 600 ? "92%" : 460,
  maxWidth: "95vw",
  outline: "none",
};

export default function DownloadFormatModal({ open, onClose, onSelect }) {
  const cardClass =
    "bg-white rounded-2xl border border-slate-200/70 shadow-xl p-6 md:p-7";

  const sizePillBase =
    "px-3 py-2 rounded-xl text-sm font-semibold border transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400/70";
  const sizes = [
    { label: "Small", px: 512 },
    { label: "Medium", px: 1024 },
    { label: "Large", px: 2048 },
  ];

  const [selectedSize, setSelectedSize] = React.useState(1024);

  const btnBase =
    "w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400/70";
  const btnPrimary = `${btnBase} bg-violet-600 text-white hover:bg-violet-700`;
  const btnSecondary = `${btnBase} border border-slate-200 text-slate-800 hover:bg-slate-50`;

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="download-format-modal">
      <Box sx={modalStyle} className={cardClass}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="download-format-modal"
              className="text-lg font-semibold text-slate-900 tracking-tight"
            >
              Download QR
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Choose size and file format to export.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-violet-100 hover:text-violet-700 transition-colors"
            aria-label="Close"
          >
            <span aria-hidden>×</span>
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
            Size (px)
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => {
              const active = selectedSize === s.px;
              return (
                <button
                  key={s.px}
                  type="button"
                  className={
                    active
                      ? `${sizePillBase} bg-violet-50 border-violet-300 text-violet-800`
                      : `${sizePillBase} bg-white border-slate-200 text-slate-700 hover:bg-slate-50`
                  }
                  onClick={() => setSelectedSize(s.px)}
                >
                  {s.label} ({s.px})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3">
          <button
            type="button"
            className={btnPrimary}
            onClick={() => onSelect({ format: "png", size: selectedSize })}
          >
            PNG
          </button>
          <button
            type="button"
            className={btnSecondary}
            onClick={() => onSelect({ format: "jpg", size: selectedSize })}
          >
            JPG
          </button>
          <button
            type="button"
            className={btnSecondary}
            onClick={() => onSelect({ format: "svg", size: selectedSize })}
          >
            SVG
          </button>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            className="text-sm font-medium text-slate-600 hover:text-violet-700 transition-colors"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </Box>
    </Modal>
  );
}

