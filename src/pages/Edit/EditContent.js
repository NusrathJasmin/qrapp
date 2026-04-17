import React, { useContext } from "react";
import { useState } from "react";
import InitialForm from "../../components/Home/InitialForm";
import QRCustomization from "../../components/Home/DefaultQR";
import InfoSelection from "../../components/BusinessCard/InfoSelection";
import Result from "../../components/BusinessCard/Result/Result";
import { QRContext } from "../../Context/QRContext";
import ModernButton from "../../components/ui/ModernButton";
import PdfForm from "../../components/Home/PdfForm";
import PdfGallryPreview from "../../components/BusinessCard/Result/PdfGallryPreview";
import PdfGalleryForm from "../../components/Home/PdfGalleryForm";

function EditContent() {
  
  const { QRType } = useContext(QRContext);  
  const [activeView, setActiveView] = useState("content");

  return (
    <section className="w-full min-w-0 h-auto">
      <div className="h-full min-w-0 bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden pb-10">
        {QRType === "URL" ? (
          <div className="flex min-w-0 gap-4 lg:gap-6 px-4 md:px-6 pt-6 flex-col md:flex-row">
            <div className="min-w-0 flex-1">
              <InitialForm />
            </div>
            <div className="w-full min-w-0 md:w-2/6 md:max-w-md md:shrink-0 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-5">
              <QRCustomization />
            </div>
          </div>
        ) : null}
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
              <div className="flex-1 min-w-0 h-full overflow-y-auto">
                <InfoSelection />
              </div>
              <div className="w-[380px] shrink-0 h-full flex justify-center">
                <Result />
              </div>
            </div>
          </>
        ) : null}
        {QRType === "PDF" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 pt-6 flex-col md:flex-row">
            <PdfForm />
            <div className="w-full md:w-2/6 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <QRCustomization />
            </div>
          </div>
        ) : null}
        {QRType === "PDF Gallery" ? (
          <div className="flex gap-4 lg:gap-6 px-4 md:px-6 pt-6 flex-col md:flex-row">
            <PdfGalleryForm />
            <div className="w-full md:w-2/6 shadow-xl bg-white rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <PdfGallryPreview />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default EditContent;
