import React, { useContext } from "react";
import { useState, useEffect } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import QRTypeSelection from "../../components/Home/QRTypeSelection";
import InitialForm from "../../components/Home/InitialForm";
import QRCustomization from "../../components/Home/DefaultQR";
import InfoSelection from "../../components/BusinessCard/InfoSelection";
import Result from "../../components/BusinessCard/Result/Result";
import { QRContext } from "../../Context/QRContext";
import WiFiForm from "../../components/Home/WiFiForm";
import PdfForm from "../../components/Home/PdfForm";
import PdfGalleryForm from "../../components/Home/PdfGalleryForm";
import ModernButton from "../../components/ui/ModernButton";
import PdfGallryPreview from "../../components/BusinessCard/Result/PdfGallryPreview";
import EventTicketContent from "../../components/BusinessCard/Contents/EventTicketContent";
import EvetTicketPreview from "../../components/BusinessCard/Result/EvetTicketPreview";
import EventContent from "../../components/BusinessCard/Contents/EventContent";
import EventPreview from "../../components/BusinessCard/Result/Event/EventPreview";
import CouponContent from "../../components/BusinessCard/Contents/CouponContent";
import CouponPreview from "../../components/BusinessCard/Result/Coupon/CouponPreview";
import ProductContent from "../../components/BusinessCard/Contents/ProductContent";
import ProductPreview from "../../components/BusinessCard/Result/Product/ProductPreview";
import SmartQrForm from "../../components/Home/SmartQrForm";
import SmartFeedbackForm from "../../components/Home/SmartFeedbackForm";
import SmartFeedbackPreview from "../../components/Home/SmartFeedbackPreview";
import eye from "../../assets/images/svg/QR/eye.svg";
import qr from "../../assets/images/svg/QR/qr.svg";
import copy from "../../assets/images/svg/QR/copy.svg";

function HomeContent() {

  const { QRType, qrProps } = useContext(QRContext);
  const [activeView, setActiveView] = useState("content");
  const [smartFeedbackPreview, setSmartFeedbackPreview] = useState(null);
  const [smartFeedbackPanelView, setSmartFeedbackPanelView] = useState("preview");
  const feedbackLink = String(qrProps?.data || "").trim();

  return (
    <section className="w-full min-w-0 h-auto">
      <div className="h-full min-w-0 bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden pb-10">
        <QRTypeSelection />
        {QRType === "URL" ? (
          <>
            <div className="flex min-w-0 gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row">

              <div className="min-w-0 flex-1">
                <InitialForm />
              </div>
              <div className="w-full min-w-0 md:w-2/6 md:max-w-md md:shrink-0 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-5">
                <QRCustomization />
              </div>
            </div>

            <div className="px-4 md:px-6 mt-6">
              <div className="bg-white/90 backdrop-blur rounded-3xl border border-slate-200/70 shadow-xl p-5 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-violet-700">
                      QUICK TIPS
                    </p>
                    <h3 className="text-base md:text-lg font-semibold text-slate-900 tracking-tight mt-1">
                      Make your QR scan fast everywhere
                    </h3>
                  </div>
                  <div className="text-[11px] md:text-xs text-slate-500">
                    Use high contrast, keep quiet zone, and test before printing.
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mt-4">
                  <div className="rounded-2xl border border-slate-200 bg-violet-50/40 p-4">
                    <p className="text-sm font-semibold text-slate-900">Contrast</p>
                    <p className="text-[11px] md:text-xs text-slate-600 mt-1 leading-snug">
                      Dark dots + light background scan best. Avoid low-contrast
                      combos.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-violet-50/40 p-4">
                    <p className="text-sm font-semibold text-slate-900">Size</p>
                    <p className="text-[11px] md:text-xs text-slate-600 mt-1 leading-snug">
                      For print, start around 2–3 cm minimum and scale up for
                      distance.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-violet-50/40 p-4">
                    <p className="text-sm font-semibold text-slate-900">Dynamic</p>
                    <p className="text-[11px] md:text-xs text-slate-600 mt-1 leading-snug">
                      Turn on Dynamic for analytics and future edits without
                      re-printing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          ""
        )}
        {QRType === "Smart QR" ? (
          <div className="flex min-w-0 gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="min-w-0 flex-1 md:h-full md:overflow-y-auto hide-scrollbar">
              <SmartQrForm />
            </div>
            <div className="w-full min-w-0 md:w-2/6 md:max-w-md md:shrink-0">
              <div className="md:sticky md:top-4 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-5">
                <QRCustomization />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "Smart Feedback" ? (
          <div className="flex min-w-0 gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="min-w-0 flex-1 md:h-full md:overflow-y-auto hide-scrollbar">
              <SmartFeedbackForm onPreviewChange={setSmartFeedbackPreview} />
            </div>
            <div className="md:w-[380px] md:shrink-0">
              <div className="md:sticky md:top-4">
                <div className="w-full bg-white rounded-3xl border border-slate-200/70 shadow-xl flex flex-col overflow-hidden">
                  <div className="px-4 py-3 md:px-5 md:py-4 border-b border-slate-200/60 bg-white/80 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] md:text-xs font-medium text-slate-500">
                        Destination link
                      </p>
                      <p className="text-xs md:text-sm text-slate-800 truncate max-w-[220px] md:max-w-[260px]">
                        {feedbackLink || "https://qr-app/pages/preview"}
                      </p>
                    </div>
                    {feedbackLink ? (
                      <CopyToClipboard text={feedbackLink}>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                          title="Copy URL"
                        >
                          <img className="w-3.5 h-3.5" alt="copy" src={copy} />
                          <span>Copy</span>
                        </button>
                      </CopyToClipboard>
                    ) : null}
                  </div>

                  <div className="w-full bg-[#f7f5ff] border-b border-slate-200/70 flex items-center justify-center px-4 py-3 md:px-5">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => setSmartFeedbackPanelView("preview")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          smartFeedbackPanelView === "preview"
                            ? "bg-violet-600 text-white shadow-sm"
                            : "text-slate-600 hover:text-violet-700"
                        }`}
                      >
                        <img className="w-3.5 h-3.5" alt="eye icon" src={eye} />
                        <span>Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSmartFeedbackPanelView("qr")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          smartFeedbackPanelView === "qr"
                            ? "bg-violet-600 text-white shadow-sm"
                            : "text-slate-600 hover:text-violet-700"
                        }`}
                      >
                        <img className="w-3.5 h-3.5" alt="QR icon" src={qr} />
                        <span>QR style</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 md:p-5">
                    {smartFeedbackPanelView === "preview" ? (
                      <SmartFeedbackPreview feedback={smartFeedbackPreview} />
                    ) : (
                      <div className="w-full min-h-[520px] relative">
                        <QRCustomization />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "Digital Business Card" ? (
          <>
            <div className="md:hidden">
              <div className="px-4 pt-4 pb-24">
                {activeView === "content" && <InfoSelection />}
                {activeView === "preview" && <Result />}
              </div>
              <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-t border-slate-200/70 flex justify-center p-3">
                <div className="w-full max-w-[520px] flex justify-around gap-3">
                  <ModernButton
                    variant={activeView === "content" ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => setActiveView("content")}
                    fullWidth
                  >
                    Content
                  </ModernButton>
                  <ModernButton
                    variant={activeView === "preview" ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setActiveView("preview")}
                    fullWidth
                  >
                    Preview
                  </ModernButton>
                </div>
              </div>
            </div>
            <div className="hidden md:flex h-[calc(100vh-120px)] gap-6 px-4 md:px-6">

              {/* LEFT */}
              <div className="flex-1 min-w-0 h-full overflow-y-auto hide-scrollbar">
                <InfoSelection />
              </div>

              {/* RIGHT */}
              <div className="w-[380px] shrink-0 h-full flex justify-center">
                <Result />
              </div>

            </div>
          </>
        ) : (
          ""
        )}
        {QRType === "WiFi" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row">
            <WiFiForm />
            <div className="w-full md:w-2/6 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <QRCustomization />
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "PDF" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row">
            <PdfForm />
            <div className="w-full md:w-2/6 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <QRCustomization />
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "PDF Gallery" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="md:flex-1 min-w-0 md:h-full md:overflow-y-auto hide-scrollbar">
              <PdfGalleryForm />
            </div>
            <div className="md:w-[380px] md:shrink-0">
              <div className="md:sticky md:top-4">
                <PdfGallryPreview />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
          {QRType === "Event Ticket" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="md:flex-1 min-w-0 md:h-full md:overflow-y-auto hide-scrollbar">
              <EventTicketContent />
            </div>
            <div className="md:w-[380px] md:shrink-0">
              <div className="md:sticky md:top-4">
                <EvetTicketPreview />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "Event" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="md:flex-1 min-w-0 md:h-full md:overflow-y-auto hide-scrollbar">
              <EventContent />
            </div>
            <div className="md:w-[380px] md:shrink-0">
              <div className="md:sticky md:top-4">
                <EventPreview />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "Coupon" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="md:flex-1 min-w-0 md:h-full md:overflow-y-auto hide-scrollbar">
              <CouponContent />
            </div>
            <div className="md:w-[380px] md:shrink-0">
              <div className="md:sticky md:top-4">
                <CouponPreview />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {QRType === "Product" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row md:h-[calc(100vh-120px)] md:overflow-hidden md:items-start">
            <div className="md:flex-1 min-w-0 md:h-full md:overflow-y-auto hide-scrollbar">
              <ProductContent />
            </div>
            <div className="md:w-[380px] md:shrink-0">
              <div className="md:sticky md:top-4">
                <ProductPreview />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </section>
  );
}

export default HomeContent;