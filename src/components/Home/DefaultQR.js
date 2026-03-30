import React, { useContext } from "react";
import { useState } from "react";
import QRGenerator from "../QRGenerator/QrGenerator";
import StylePopup from "../popup/StyleOptionsModal";
import { QRContext } from "../../Context/QRContext";
import ModernButton from "../ui/ModernButton";
import DownloadFormatModal from "../popup/DownloadFormatModal";

const QRCustomization = () => {
  const {
    setDownload,
    isDownloadModalOpen,
    setIsDownloadModalOpen,
    setDownloadFormat,
    setDownloadSize,
  } = useContext(QRContext);
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [action, setAction] = useState("");

  const openPopup = (actionType) => {
    setAction(actionType);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };

  const handleDownloadClick = () => {
    setIsDownloadModalOpen(true);
  };

  const handleSelectFormat = ({ format, size }) => {
    setDownloadFormat(format);
    setDownloadSize(size);
    setIsDownloadModalOpen(false);
    setDownload(true);
  };

  return (
    <div className="h-full flex flex-col items-center bg-white gap-5 p-5 md:p-6 rounded-3xl overflow-hidden" >
      <div className="w-full flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-violet-700">
            PREVIEW
          </p>
          <h3 className="text-base font-semibold text-slate-900 tracking-tight mt-1">
            Your QR code
          </h3>
        </div>
        <button
          type="button"
          onClick={() => openPopup("color")}
          className="text-xs font-semibold text-slate-600 hover:text-violet-700 transition-colors"
        >
          Customize
        </button>
      </div>

      {/* QR Code Container */}
      <div className="w-72 h-72 bg-white p-4 flex items-center justify-center rounded-2xl border border-slate-200 shadow-sm">
        <div className="w-full h-full flex items-center justify-center">
          <QRGenerator size={260} className="w-full h-full object-contain" />
        </div>
      </div>

      {/* <div className="flex justify-center text-gray-600">
      
        <button
          className={`py-2 px-4 ${action === "color" ? "text-blue-500" : ""}`}
          onClick={() => openPopup("color")}
        >
          COLOR
        </button>
        <button
          className={`py-2 px-4 ${action === "shapes" ? "text-blue-500" : ""}`}
          onClick={() => openPopup("qrInnerShape")}
        >
          SHAPES
        </button>
        <button
          className={`py-2 px-4 ${action === "logo" ? "text-blue-500" : ""}`}
          onClick={() => openPopup("logo")}
        >
          LOGO
        </button>
      </div> */}

      {/* <div className="flex justify-center space-x-4">
        <img src={QRCode} alt="Sticker 1" className="w-12 h-12 rounded-full" />
        <img src={QRCode} alt="Sticker 2" className="w-12 h-12 rounded-full" />
        <img src={QRCode} alt="Sticker 3" className="w-12 h-12 rounded-full" />
      </div> */}

      {/* <button
        type="button"
        onClick={() => openPopup("color")}
        className="text-violet-700/90 flex items-center space-x-2 hover:text-violet-800 text-sm font-medium"
      >
        <span>QR Design Options</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button> */}

      <div className="w-full flex justify-center mt-auto pt-3">
        <ModernButton
          type="button"
          fullWidth
          size="lg"
          variant="landingPrimary"
          onClick={handleDownloadClick}
        >
          Download QR
        </ModernButton>
      </div>

      {isPopupOpen && (
        <StylePopup
          action={action}
          setAction={setAction}
          open={isPopupOpen}
          close={closePopup}
          className="top-0"
        />
      )}

      <DownloadFormatModal
        open={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        onSelect={handleSelectFormat}
      />
    </div>
  );
};

export default QRCustomization;
