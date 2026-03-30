import React, { useContext } from "react";
import { useState } from "react";
import BusinessCard from "../../assets/images/svg/QR/BusinessCard.svg";
import ProductCard from "../../assets/images/svg/QR/ProductCard.svg";
import FormCard from "../../assets/images/svg/QR/FormCard.svg";
import Pdf from "../../assets/images/svg/QR/Pdf.svg";
import PetTag from "../../assets/images/svg/QR/paw.png";
import Url from "../../assets/images/svg/QR/Url.svg";
import UserPlus from "../../assets/images/svg/QR/UserPlus.svg";
import { QRContext } from "../../Context/QRContext";

function QRTypeSelection() {
  const { QRType, setQRType } = useContext(QRContext);

  const [clicked, setClicked] = useState(QRType);

  const handleSelect = (type) => {
    setQRType(type);
    setClicked(type);
  };

  const btnBase =
    "inline-flex items-center justify-center gap-2 px-3 md:px-4 py-2.5 min-h-[2.25rem] rounded-full border text-xs md:text-sm font-medium transition-all whitespace-nowrap";

  return (
    <div className="px-4 pt-4 pb-5 md:px-7 md:pt-7 md:pb-6 flex items-center justify-between gap-3 overflow-x-auto bg-[rgba(250,248,255,0.95)] border-b border-slate-200/80">
      <div className="flex flex-col gap-1 shrink-0">
        <h2 className="text-sm md:text-base font-semibold text-slate-900 tracking-tight">
          Choose QR type
        </h2>
        <p className="text-[10px] md:text-xs text-slate-500">
          Switch between URL, digital card, WiFi, PDF and PDF Gallery in one place.
        </p>
      </div>
      <ul className="flex items-center gap-3 md:gap-4 flex-nowrap shrink-0 list-none m-0 p-0 text-slate-500">
        <li className="flex items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "URL"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("URL")}
          >
            <img src={Url} className="w-4 md:w-5 shrink-0" alt="URL" />
            <span>URL</span>
          </button>
        </li>
        <li className="flex items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Digital Business Card"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Digital Business Card")}
          >
            <img
              src={BusinessCard}
              className="w-4 md:w-5 shrink-0"
              alt="Digital Business Cards"
            />
            <span className="hidden sm:inline">Digital Business Cards</span>
            <span className="sm:hidden">Business</span>
          </button>
        </li>
        <li className="flex items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "WiFi"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("WiFi")}
          >
            <img
              src={ProductCard}
              className="w-4 md:w-5 shrink-0"
              alt="WiFi"
            />
            <span>WiFi</span>
          </button>
        </li>
        <li className="flex items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "PDF"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("PDF")}
          >
            <img
              src={Pdf}
              className="w-4 md:w-5 shrink-0"
              alt="PDF"
            />
            <span>PDF</span>
          </button>
        </li>
        <li className="flex items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "PDF Gallery"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("PDF Gallery")}
          >
            <img
              src={Pdf}
              className="w-4 md:w-5 shrink-0"
              alt="PDF Gallery"
            />
            <span className="hidden sm:inline">PDF Gallery</span>
            <span className="sm:hidden">Gallery</span>
          </button>
        </li>
      </ul>
    </div>
  );
}

export default QRTypeSelection;
