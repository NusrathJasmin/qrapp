import React, { useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import InfoSelection from "../../components/BusinessCard/InfoSelection";
import Result from "../../components/BusinessCard/Result/Result";
import { QRContext } from "../../Context/QRContext";
import ModernButton from "../../components/ui/ModernButton";
import DashboardSettingsContext from "../../Context/DashboardSettingsContext";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";

function DefaultDbcDesign() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setQRType } = useContext(QRContext);
  const { setItems } = useContext(FormContext);
  const { setTempData } = useContext(TemplateContext);
  const { loading, defaultDbcItems, defaultTemplateId, defaultTemplateData } =
    useContext(DashboardSettingsContext);
  const [activeView, setActiveView] = useState("content");
  const appliedRef = useRef(false);

  useEffect(() => {
    // Force DBC builder on this route
    setQRType("Digital Business Card");
  }, [setQRType]);

  useEffect(() => {
    if (loading) return;
    if (appliedRef.current) return;

    if (defaultTemplateData && typeof defaultTemplateData === "object") {
      setTempData(defaultTemplateData);
    } else if (defaultTemplateId) {
      setTempData((prev) => ({ ...prev, id: defaultTemplateId }));
    }

    if (Array.isArray(defaultDbcItems) && defaultDbcItems.length) {
      const sorted = [...defaultDbcItems].sort((a, b) => {
        const ao = typeof a?.order === "number" ? a.order : 0;
        const bo = typeof b?.order === "number" ? b.order : 0;
        return ao - bo;
      });
      setItems(sorted);
    }

    appliedRef.current = true;
  }, [defaultDbcItems, defaultTemplateData, defaultTemplateId, loading, setItems, setTempData]);

  return (
    <div className="qr-app flex flex-col h-screen w-screen bg-[#f3f2fb] overflow-hidden">
      <DashBoardHeader />
      <div className="flex-1 min-h-0 overflow-hidden px-4 md:px-6 py-4 md:py-6">
        <div className="max-w-screen-2xl mx-auto w-full h-full flex flex-col min-h-0">
          <div className="shrink-0 mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                SETTINGS
              </p>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight mt-1">
                Default digital business card design
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                Configure default fields/order, template, and design options for restricted users.
              </p>
            </div>
            <ModernButton
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigate("/dashboard")}
              className="whitespace-nowrap"
            >
              Back to dashboard
            </ModernButton>
          </div>

          <div className="flex-1 min-h-0 bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
            {/* Mobile */}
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

            {/* Desktop */}
            <div className="hidden md:flex h-full gap-6 px-4 md:px-6 py-4">
              <div className="flex-1 min-w-0 h-full overflow-y-auto">
                <InfoSelection />
              </div>
              <div className="w-[380px] shrink-0 h-full flex justify-center">
                <Result />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DefaultDbcDesign;

