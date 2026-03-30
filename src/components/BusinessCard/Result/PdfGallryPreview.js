import React, { useContext, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { useLocation } from "react-router-dom";
import { FormContext } from "../../../Context/DataContext";
import { QRContext } from "../../../Context/QRContext";
import TemplateContext from "../../../Context/TemplateContext";
import AuthContext from "../../../Context/AuthContext";
import copy from "../../../assets/images/svg/QR/copy.svg";
import eye from "../../../assets/images/svg/QR/eye.svg";
import qr from "../../../assets/images/svg/QR/qr.svg";
import next from "../../../assets/images/svg/next-28.svg";
import pdfIcon from "../../../assets/images/Templates/pdf.png";
import "../test.css";
import QRCustomization from "../../Home/DefaultQR";
import SaveUrlModal from "../SaveModal";
import ModernButton from "../../ui/ModernButton";

const emptyPdfGallery = {
  fields: { title: "", description: "" },
  pdfList: [],
  show_card_background: true,
};

function resolveCardShadow(tempData) {
  const r = tempData?.card?.shadow?.range;
  if (r == null || typeof r.x !== "number") {
    return "0 4px 14px rgba(15, 23, 42, 0.18)";
  }
  const c = tempData?.card?.shadow?.color || "#000000";
  return `${r.x}px ${r.y}px ${r.blur}px ${r.spread}px ${c}`;
}

/**
 * Result-style shell (link, copy, Preview / QR style, Save) with a single fixed
 * PDF gallery phone layout — no Template id selection.
 *
 * @param {object} [props]
 * @param {object} [props.pdfGalleryData] — Optional override: { fields: { title, description }, pdfList, show_card_background }
 * @param {() => void} [props.onSaveClick] — If provided, Save calls this instead of opening SaveUrlModal
 */
function PdfGallryPreview({ pdfGalleryData: pdfGalleryOverride, onSaveClick }) {
  const [qrShow, setQRShow] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const { items, previewItems } = useContext(FormContext);
  const { qrProps } = useContext(QRContext);
  const { tempData } = useContext(TemplateContext);
  const { userData } = useContext(AuthContext);
  const location = useLocation();

  const isDefaultDbcMode =
    location.state?.mode === "default-dbc-design" ||
    location.pathname.includes("/dashboard/default-dbc-design");

  const userType = userData?.user_type;
  const userFixQrDesign = userData?.user_settings?.fix_qr_design;
  const canEditQrStyle = !(
    String(userType || "").toLowerCase() === "user" &&
    userFixQrDesign === true
  );

  const sourceItems = previewItems || items;
  const fromContext = sourceItems?.find((item) => item.name === "PDF Gallery");
  const pdfItem = pdfGalleryOverride || fromContext || emptyPdfGallery;
  const pdfList = Array.isArray(pdfItem.pdfList) ? pdfItem.pdfList : [];

  const { data: link } = { ...qrProps };
  const defaultLinkPrefix = "89.167.102.77:3000/pages/";
  const frameColor =
    (tempData?.colors?.primaryColor && String(tempData.colors.primaryColor).trim()) ||
    "#0f172a";

  const headerBg =
    (tempData?.colors?.secondaryColor && String(tempData.colors.secondaryColor).trim()) ||
    "#0f172a";
  const bodyBg =
    (tempData?.card?.primaryColor && String(tempData.card.primaryColor).trim()) ||
    "#2563eb";
  const titleColor =
    (tempData?.colors?.primaryTextColor && String(tempData.colors.primaryTextColor).trim()) ||
    "#ffffff";
  const subtitleColor =
    (tempData?.colors?.secondaryTextColor && String(tempData.colors.secondaryTextColor).trim()) ||
    "rgba(255,255,255,0.85)";

  const fontClass = [tempData?.fonts?.className, tempData?.fonts?.size]
    .filter(Boolean)
    .join(" ")
    .trim();
  const titleFont = fontClass || "text-lg font-bold";
  const bodyFont = fontClass || "text-sm";

  const borderRange = Number(tempData?.card?.borderRange);
  const cardRadius = Number.isFinite(borderRange) && borderRange > 0 ? borderRange : 20;

  const openModal = () => {
    if (typeof onSaveClick === "function") {
      onSaveClick();
      return;
    }
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200/70 shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3 md:px-5 md:py-4 border-b border-slate-200/60 bg-white/80 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] md:text-xs font-medium text-slate-500">
            {isDefaultDbcMode ? "Url starts with" : "Destination link"}
          </p>
          <p className="text-xs md:text-sm text-slate-800 truncate max-w-[220px] md:max-w-[260px]">
            {isDefaultDbcMode
              ? defaultLinkPrefix
              : link || "https://qr-app/pages/preview"}
          </p>
        </div>
        {!isDefaultDbcMode && link && (
          <CopyToClipboard text={link}>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
              title="Copy URL"
            >
              <img className="w-3.5 h-3.5" alt="copy" src={copy} />
              <span>Copy</span>
            </button>
          </CopyToClipboard>
        )}
      </div>

      <div className="w-full bg-[#f7f5ff] border-b border-slate-200/70 flex items-center justify-between px-4 py-3 md:px-5">
        {!isDefaultDbcMode ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-1.5 py-1">
            <button
              type="button"
              onClick={() => setQRShow(false)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                !qrShow
                  ? "bg-violet-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-violet-700"
              }`}
            >
              <img className="w-3.5 h-3.5" alt="eye icon" src={eye} />
              <span>Preview</span>
            </button>
            {canEditQrStyle ? (
              <button
                type="button"
                onClick={() => setQRShow(true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  qrShow
                    ? "bg-violet-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-violet-700"
                }`}
              >
                <img className="w-3.5 h-3.5" alt="QR icon" src={qr} />
                <span>QR style</span>
              </button>
            ) : null}
          </div>
        ) : (
          <div className="text-[11px] md:text-xs font-medium text-slate-600" />
        )}
        <ModernButton
          type="button"
          size="sm"
          variant="landingPrimary"
          onClick={openModal}
          className="whitespace-nowrap"
        >
          {isDefaultDbcMode ? "Save default page design" : "Save QR"}
        </ModernButton>
      </div>

      {typeof onSaveClick !== "function" && (
        <SaveUrlModal isOpen={isModalOpen} onClose={closeModal} />
      )}

      {!qrShow && (
        <div className="max-w-full p-4 md:p-5 box-border">
          <div
            className="min-h-[520px] relative w-full main-div shadow-lg shadow-black rounded-[30px]"
            style={{
              borderWidth: "11px",
              borderColor: "black",
              borderStyle: "solid",
              backgroundColor: frameColor,
              height: "650px",
            }}
          >
            <div className="hide-scrollbar rounded-3xl relative w-full h-full flex flex-col items-center overflow-y-scroll">
              <div className="w-full flex-1 flex flex-col items-stretch px-3 pt-4 pb-6">
                <div
                  className="w-full flex-1 flex flex-col overflow-hidden rounded-[22px]"
                  style={{
                    backgroundColor: pdfItem?.show_card_background ? bodyBg : "transparent",
                    borderRadius: `${cardRadius}px`,
                    boxShadow: pdfItem?.show_card_background
                      ? resolveCardShadow(tempData)
                      : "none",
                  }}
                >
                  <div
                    className="shrink-0 pt-7 pb-10 flex justify-center"
                    style={{ backgroundColor: headerBg }}
                  >
                    <div
                      className="w-[72px] h-[72px] rounded-full border-2 border-white/25 bg-white/10"
                      aria-hidden
                    />
                  </div>
                  <div
                    className="flex-1 min-h-0 flex flex-col rounded-t-[26px] -mt-5 px-4 pt-5 pb-4"
                    style={{
                      backgroundColor: bodyBg,
                      color: titleColor,
                    }}
                  >
                    <h2
                      className={`${titleFont} text-center px-1`}
                      style={{ color: titleColor }}
                    >
                      {pdfItem?.fields?.title || "Company name"}
                    </h2>
                    <p
                      className={`${bodyFont} text-center mt-2 px-1 leading-relaxed`}
                      style={{ color: subtitleColor }}
                    >
                      {pdfItem?.fields?.description || "Add a short description for your PDF gallery."}
                    </p>
                    <div className="mt-5 flex flex-col gap-0 flex-1 min-h-0 overflow-y-auto">
                      {pdfList.length === 0 ? (
                        <p
                          className="text-center text-sm py-6 opacity-80"
                          style={{ color: subtitleColor }}
                        >
                          No PDFs yet — add files to see them here.
                        </p>
                      ) : (
                        pdfList.map((info, index) => {
                          const href = info?.pdfLink || info?.pdf_file || "";
                          const open = () => {
                            if (href) window.open(href, "_blank", "noopener,noreferrer");
                          };
                          return (
                            <div key={`${info?.pdfTitle || "pdf"}-${index}`} className="w-full">
                              <div className="w-full h-px bg-white/25" />
                              <button
                                type="button"
                                onClick={open}
                                className="w-full justify-between p-3 flex items-center text-left bg-transparent border-0 cursor-pointer hover:bg-white/5 rounded-lg transition-colors"
                              >
                                <div className="flex items-center min-w-0 gap-2">
                                  <img src={pdfIcon} className="w-14 shrink-0" alt="" />
                                  <div className="min-w-0">
                                    <p
                                      className="text-base font-semibold truncate"
                                      style={{ color: titleColor }}
                                    >
                                      {info?.pdfTitle || "PDF"}
                                    </p>
                                    <p
                                      className="text-sm truncate"
                                      style={{ color: subtitleColor }}
                                    >
                                      {info?.subTitle || ""}
                                    </p>
                                  </div>
                                </div>
                                <img src={next} className="w-6 shrink-0 opacity-90" alt="" />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isDefaultDbcMode ? (
        <div className="">
          {qrShow && canEditQrStyle && (
            <div className="w-full min-h-[520px] relative">
              <QRCustomization />
            </div>
          )}
          {qrShow && !canEditQrStyle ? (
            <div className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-xs text-slate-600">
              QR style editing is disabled for your account.
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default PdfGallryPreview;
