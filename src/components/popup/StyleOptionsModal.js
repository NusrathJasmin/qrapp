import useClickOutside from "../../components/HelperComponents/useClickOutside";
import QrGenerator from "../../components/QRGenerator/QrGenerator";
import QRShape from "../../components/StyleOptions/QRShape";
import QRColor from "../../components/StyleOptions/QRColor";
import QRBackground from "../../components/StyleOptions/QRBackground";
import QRInnerShape from "../../components/StyleOptions/QRInnerShape";
import QRLogo from "../../components/StyleOptions/QRLogo";
import QRFrame from "../../components/StyleOptions/QRFrame";
import React, { useEffect, useState } from "react";

const StylePopup = ({
  open,
  close,
  action,
  setAction,
  readOnly = false,
  onSave,
  saveLabel = "Save design",
  saveDisabled = false,
  showSave = false,
}) => {
  let domNode = useClickOutside(() => {
    close();
  });
  const [modalStyle, setModalStyle] = useState({});
  useEffect(() => {
    const updateStyle = () => {
      const width = window.innerWidth;
      if (width < 480) {
        setModalStyle({
          width: "88%",
          top:"20px",
          bottom:"20px"
        });
      } else if (width <= 768) {
        setModalStyle({
          width: "92%",
        });
      } else {
        setModalStyle({
          width: "75%",
        });
      }
    };

    // Initialize the style
    updateStyle();

    // Update style on resize
    window.addEventListener("resize", updateStyle);
    return () => window.removeEventListener("resize", updateStyle);
  }, []);


  const tabBase =
    "cursor-pointer text-sm font-medium transition-colors border-b-2 border-transparent pb-2";
  const tabActive = "text-violet-700 border-violet-600";
  const tabInactive = "text-slate-500 hover:text-violet-600 border-transparent";

  return (
    <div
      className={`orido_tm_modalbox style-options-modal ${open ? "opened" : ""}`}
      style={{ marginTop: "0px" }}
    >
      <div
        className="box_inner bg-white rounded-2xl border border-slate-200/70 shadow-xl overflow-hidden"
        ref={domNode}
        style={{ ...modalStyle }}
      >
        <div className="close">
          <button
            type="button"
            className="c-pointer w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-violet-100 hover:text-violet-700 border-0 transition-colors"
            onClick={() => close()}
            aria-label="Close"
          >
            <i className="icon-cancel" />
          </button>
        </div>
        <div className="description_wrap bg-white p-6 md:p-8">
          <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
            Customize QR Code
          </h3>
          {readOnly ? (
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] md:text-xs text-slate-600">
              QR design is restricted. You can preview it, but you can’t change colors, shapes, frames, or logo.
            </div>
          ) : null}
          <ul className="mt-4 md:mt-6 w-full flex items-center justify-start gap-6 md:gap-8 text-sm border-b border-slate-200/80 pb-1">
            <li
              className={`${tabBase} ${action === "color" ? tabActive : tabInactive}`}
              onClick={() => (readOnly ? null : setAction("color"))}
            >
              Colors
            </li>
            <li
              className={`${tabBase} ${action === "shapes" ? tabActive : tabInactive}`}
              onClick={() => (readOnly ? null : setAction("shapes"))}
            >
              QR Shapes
            </li>
            <li
              className={`${tabBase} ${action === "logo" ? tabActive : tabInactive}`}
              onClick={() => (readOnly ? null : setAction("logo"))}
            >
              Logo
            </li>
            <li
              className={`${tabBase} ${action === "background" ? tabActive : tabInactive}`}
              onClick={() => (readOnly ? null : setAction("background"))}
            >
              Background
            </li>
            <li
              className={`${tabBase} ${action === "frames" ? tabActive : tabInactive}`}
              onClick={() => (readOnly ? null : setAction("frames"))}
            >
              Frames
            </li>
            <li
              className={`${tabBase} ${action === "qrInnerShape" ? tabActive : tabInactive}`}
              onClick={() => (readOnly ? null : setAction("qrInnerShape"))}
            >
              Shapes
            </li>
          </ul>
          <div className="w-full flex flex-col md:flex-row gap-6 mt-6 md:max-h-[calc(100vh-11rem)] md:min-h-0">
            <div
              className={`w-full min-w-0 md:min-h-0 md:overflow-y-auto md:pr-2 ${readOnly ? "pointer-events-none opacity-60" : ""}`}
              aria-disabled={readOnly}
            >
              {action === "shapes" ? (
                <QRShape />
              ) : action === "color" ? (
                <QRColor />
              ) : action === "logo" ? (
                <QRLogo />
              ) : action === "background" ? (
                <QRBackground />
              ) : action === "frames" ? (
                <QRFrame />
              ) : action === "qrInnerShape" ? (
                <QRInnerShape />
              ) : null}
            </div>
            <div className="md:w-1/4 w-full shrink-0 flex flex-col items-center justify-start p-4 rounded-2xl bg-violet-50/40 border border-slate-200/70 md:sticky md:top-6 md:self-start">
              <p className="text-xs font-medium text-violet-700 uppercase tracking-wider mb-3">
                QR Overview
              </p>
              <QrGenerator size={260} className="w-28 h-28" />
              <p className="text-xs text-slate-500 mt-3 px-2 text-center">
                Use darker colors for dots and lighter for background so your QR stays scannable.
              </p>
              {showSave && typeof onSave === "function" ? (
                <button
                  type="button"
                  onClick={onSave}
                  disabled={saveDisabled}
                  className="mt-4 w-full inline-flex items-center justify-center rounded-xl bg-violet-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400/60 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saveLabel}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default StylePopup;
