import React, { useContext } from "react";
import fb from "../../assets/images/Templates/fb.jpeg"
import insta from "../../assets/images/Templates/insta.jpg"
import { QRContext } from '../../Context/QRContext'
import convertToBase64 from "../../helpers/ImageInBase64"

function QRLogo() {
    const { updateQRProps, qrProps } = useContext(QRContext)
    const handleImageClick = async (imagePath) => {
      const base64 = await convertToBase64(imagePath);
      updateQRProps("logo", base64);
    };
  return (
    <div className="mt-2 w-full flex flex-col gap-5 p-1">
      <div className="w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70">
        <p className="text-sm font-medium text-slate-700 mb-3">Select Logo</p>
        <div className="flex gap-4 flex-wrap">
          <button
            type="button"
            className="w-16 h-16 rounded-2xl border-2 border-slate-200 bg-white p-1 overflow-hidden hover:border-violet-300 hover:shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400/70"
            onClick={() => handleImageClick(fb)}
          >
            <img className="w-full h-full object-cover rounded-xl" src={fb} alt="Facebook logo" />
          </button>
          <button
            type="button"
            className="w-16 h-16 rounded-2xl border-2 border-slate-200 bg-white p-1 overflow-hidden hover:border-violet-300 hover:shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400/70"
            onClick={() => handleImageClick(insta)}
          >
            <img className="w-full h-full object-cover rounded-xl" src={insta} alt="Instagram logo" />
          </button>
        </div>
      </div>
      <div className="w-full rounded-2xl p-5 bg-violet-50/40 border border-slate-200/70">
        <p className="text-sm font-medium text-slate-700 mb-3">Upload Logo</p>
        <div className="flex items-center gap-3 flex-wrap">
          <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-white px-4 py-3 text-sm font-medium text-violet-700 hover:border-violet-300 hover:bg-violet-50/50 cursor-pointer transition-colors">
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={async (e) => {
              const file = e.target.files[0];
              if (file) {
                const base64 = await convertToBase64(file);
                updateQRProps("logo", base64);
              }
            }}
          />
          <span>Choose file</span>
          </label>
          {qrProps?.logo ? (
            <button
              type="button"
              onClick={() => updateQRProps("logo", "")}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default QRLogo