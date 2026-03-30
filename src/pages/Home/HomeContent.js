import React, { useContext } from "react";
import { useState, useEffect } from "react";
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

function HomeContent() {

  const { QRType } = useContext(QRContext);
  const [activeView, setActiveView] = useState("content");

  return (
    <section className="w-full h-auto">
      <div className="h-full bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden pb-10">
        <QRTypeSelection />
        {QRType === "URL" ? (
          <>
            <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row">

              <InitialForm />
              <div className="w-full md:w-2/6 min-w-[300px] shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-5">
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
              <div className="flex-1 min-w-0 h-full overflow-y-auto">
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
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 flex-col md:flex-row">
            <PdfGalleryForm />
            <div className="w-full md:w-2/6 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <QRCustomization />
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