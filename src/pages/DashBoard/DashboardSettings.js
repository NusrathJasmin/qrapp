import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import DashboardSettingsContext from "../../Context/DashboardSettingsContext";
import { QRContext } from "../../Context/QRContext";
import StylePopup from "../../components/popup/StyleOptionsModal";

function DashboardSettings() {
  const navigate = useNavigate();
  const {
    fixTemplate,
    setFixTemplate,
    fixQRDesign,
    setFixQRDesign,
    defaultQrProps,
    setDefaultQrProps,
    loading,
  } = useContext(DashboardSettingsContext);
  const { qrProps, replaceQrProps } = useContext(QRContext);
  const [styleOpen, setStyleOpen] = useState(false);
  const [styleAction, setStyleAction] = useState("color");

  const disabled = loading;

  const confirmGlobalImpactChange = async (onConfirm) => {
    const result = await Swal.fire({
      title: "Apply this setting?",
      text: "This change affects all users.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Apply",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      onConfirm();
    }
  };

  useEffect(() => {
    if (!styleOpen) return;
    if (!defaultQrProps) return;
    // When opening the popup from Settings, start from previously saved defaults.
    // Keep the current `data` value intact (not part of styling).
    replaceQrProps({ ...defaultQrProps, data: qrProps?.data });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [styleOpen]);

  // const defaultQrPreview = useMemo(() => {
  //   if (!defaultQrProps) return null;
  //   const data = "https://qrapp.local/preview";
  //   return {
  //     frameSvgUrl: defaultQrProps.frameSvgUrl || "",
  //     frameLayout: {
  //       frameQrInsetRatio: defaultQrProps.frameQrInsetRatio,
  //       frameQrOffsetX: defaultQrProps.frameQrOffsetX,
  //       frameQrOffsetY: defaultQrProps.frameQrOffsetY,
  //       frameQrScale: defaultQrProps.frameQrScale,
  //     },
  //     qrProps: {
  //       data,
  //       dotColor: defaultQrProps.color,
  //       bgColor: defaultQrProps.bgColor,
  //       dotType: defaultQrProps.dotType,
  //       cornerSquareType: defaultQrProps.cornerSquareType,
  //       cornerSquareColor: defaultQrProps.cornerSquareColor,
  //       cornerDotType: defaultQrProps.cornerDotType,
  //       cornerDotColor: defaultQrProps.cornerDotColor,
  //       qrOutlineShape: defaultQrProps.qrOutlineShape,
  //       qrOutlineColor: defaultQrProps.qrOutlineColor,
  //       qrOutlineThickness: defaultQrProps.qrOutlineThickness,
  //       qrOutlineDasharray: defaultQrProps.qrOutlineDasharray,
  //       qrOutlineRound: defaultQrProps.qrOutlineRound,
  //       logo: defaultQrProps.logo,
  //     },
  //   };
  // }, [defaultQrProps]);

  return (
    <div className="w-full flex flex-col p-5 md:p-6">
      <StylePopup
        open={styleOpen}
        close={() => setStyleOpen(false)}
        action={styleAction}
        setAction={setStyleAction}
        readOnly={false}
        showSave
        saveLabel="Save default design"
        saveDisabled={disabled}
        onSave={() => {
          setDefaultQrProps(qrProps);
          setStyleOpen(false);
        }}
      />
      <div className="mb-6">
        <h3 className="text-base md:text-lg font-semibold text-slate-900">
          Settings
        </h3>
        <p className="text-[11px] md:text-xs text-slate-500 mt-1">
          Admin-only options that apply across the app.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-slate-500 mb-4">Loading settings…</p>
      )}
      {/* {error && !loading && (
        <p className="text-sm text-red-600 mb-4" role="alert">
          {error}
        </p>
      )} */}

      <div className="space-y-6">
        {/* Fix template toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-2xl border border-slate-200/70 bg-slate-50/50">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-800">Fix template</p>
            <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
              When enabled, users cannot change the page template when creating or editing a page. The template stays fixed.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={fixTemplate}
            disabled={disabled}
            onClick={() =>
              confirmGlobalImpactChange(() => setFixTemplate(!fixTemplate))
            }
            className={`shrink-0 relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400/60 disabled:opacity-50 disabled:cursor-not-allowed ${
              fixTemplate ? "bg-violet-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                fixTemplate ? "left-[22px]" : "left-0.5"
              }`}
            />
          </button>
        </div>

        {/* Default DBC page design */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-2xl border border-slate-200/70 bg-white">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-800">
              Default business card page design
            </p>
            <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
              Configure the default fields/order, template, and page design options for Digital Business Card.
            </p>
          </div>
          <button
            type="button"
            disabled={disabled}
            onClick={() =>
              navigate("/dashboard/default-dbc-design", {
                state: { mode: "default-dbc-design" },
              })
            }
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 h-10 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-400/60 disabled:opacity-50"
          >
            Set default page design
          </button>
        </div>

        {/* Fix QR design toggle */}
        <div className="flex flex-col gap-4 p-4 rounded-2xl border border-slate-200/70 bg-slate-50/50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex-1">
            <p className="text-sm font-medium text-slate-800">Fix QR design</p>
            <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
              When enabled, users cannot change QR code style (colors, shape, logo). The design stays fixed.
            </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={fixQRDesign}
              disabled={disabled}
              onClick={() =>
                confirmGlobalImpactChange(() => setFixQRDesign(!fixQRDesign))
              }
              className={`shrink-0 relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400/60 disabled:opacity-50 disabled:cursor-not-allowed ${
                fixQRDesign ? "bg-violet-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                  fixQRDesign ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex-1">
              <p className="text-xs font-semibold text-slate-800">
                Default QR design
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Configure the QR style (colors, shapes, logo) that gets enforced for restricted users.
              </p>
            </div>
            <button
              type="button"
              disabled={disabled}
              onClick={() => setStyleOpen(true)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 h-10 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-400/60 disabled:opacity-50"
            >
              Set default QR design
            </button>
          </div>

          {/* <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Default QR preview
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-start">
              {defaultQrPreview ? (
                <div className="rounded-2xl bg-violet-50/40 border border-slate-200/70 p-3">
                  <QrPreviewSvg
                    size={160}
                    frameSvgUrl={defaultQrPreview.frameSvgUrl}
                    qrProps={defaultQrPreview.qrProps}
                    frameLayout={defaultQrPreview.frameLayout}
                  />
                </div>
              ) : (
                <div className="w-full rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-6 text-center text-xs text-slate-500">
                  No default QR design is set.
                </div>
              )}
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default DashboardSettings;
