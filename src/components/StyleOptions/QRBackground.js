import React, { useContext } from "react";
import { QRContext } from "../../Context/QRContext";
import SelectField from "../ui/SelectField";

function QRBackground() {
  const { updateQRProps, qrProps } = useContext(QRContext);

  const cardClass = "w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70";
  const titleClass = "text-sm font-semibold text-slate-900 mb-3";
  const helperClass = "text-xs text-slate-500 mb-4";

  const opacityValue = typeof qrProps.bgImageOpacity === "number" ? qrProps.bgImageOpacity : 0.5;

  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
      <div className={cardClass}>
        <p className={titleClass}>Background image</p>
        <p className={helperClass}>
          Add an image behind your QR. Keep opacity low and dots dark for best scanning.
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => updateQRProps("bgImage", String(reader.result || ""));
                reader.readAsDataURL(file);
              }}
              className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-violet-600 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-violet-700"
            />
            {qrProps.bgImage ? (
              <button
                type="button"
                onClick={() => updateQRProps("bgImage", "")}
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Clear
              </button>
            ) : null}
          </div>

          {qrProps.bgImage ? (
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl overflow-hidden border border-slate-200 bg-white">
                <img
                  src={qrProps.bgImage}
                  alt="QR background preview"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-slate-700">Fit</span>
                  <SelectField
                    value={qrProps.bgImageFit || "cover"}
                    onChange={(v) => updateQRProps("bgImageFit", v)}
                    options={[
                      { value: "cover", label: "Cover" },
                      { value: "contain", label: "Contain" },
                      { value: "stretch", label: "Stretch" },
                    ]}
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-slate-700">
                    Opacity {Number(opacityValue).toFixed(2)}
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={opacityValue}
                    onChange={(e) => updateQRProps("bgImageOpacity", Number(e.target.value))}
                    className="w-full accent-violet-600 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default QRBackground;

