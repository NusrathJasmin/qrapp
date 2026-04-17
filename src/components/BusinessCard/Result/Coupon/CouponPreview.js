import React, { useContext, useEffect, useMemo, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { FormContext } from "../../../../Context/DataContext";
import { QRContext } from "../../../../Context/QRContext";
import AuthContext from "../../../../Context/AuthContext";
import TemplateContext from "../../../../Context/TemplateContext";
import { authAxios } from "../../../../axiosInstance";
import { selectEventData } from "../../../../Store/Event";
import copy from "../../../../assets/images/svg/QR/copy.svg";
import eye from "../../../../assets/images/svg/QR/eye.svg";
import qr from "../../../../assets/images/svg/QR/qr.svg";
import QRCustomization from "../../../Home/DefaultQR";
import ModernButton from "../../../ui/ModernButton";
import CouponTemplate from "./CouponTemplate";
import SaveModal from "./SaveModal";

  function CouponPreview() {
  const [qrShow, setQRShow] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const { resetToInitialState } = useContext(FormContext);
  const { updateLink, setpathEnd, setEdit, resetState, qrProps } =
    useContext(QRContext);
  const eventData = useSelector(selectEventData);

  /** Single Event block object passed to `EventTemplate` (not an array). */
  const eventPreviewData = useMemo(
    () => ({
      name: "Event",
      type: "Event",
      isEnabled: eventData.enable_component !== false,
      show_card_background: eventData.show_card_background !== false,
      fields: {
        brand_logo: eventData.brand_logo,
        organizer: eventData.organizer,
        title: eventData.title,
        summary: eventData.summary,
        about: eventData.about,
        start_datetime: eventData.start_datetime,
        end_datetime: eventData.end_datetime,
        address: eventData.address,
        google_map_url: eventData.google_map_url,
        button_label: eventData.button_label,
        button_link: eventData.button_link,
        order: eventData.order,
      },
    }),
    [eventData]
  );

  const { userData } = useContext(AuthContext);
  const { tempData } = useContext(TemplateContext);
  const location = useLocation();

  const isDefaultDbcMode =
    location.state?.mode === "default-dbc-design" ||
    location.pathname.includes("/dashboard/default-dbc-design");
  const userType = userData?.user_type;
  const userFixQrDesign = userData?.user_settings?.fix_qr_design;
  const canEditQrStyle =
    !(
      String(userType || "").toLowerCase() === "user" &&
      userFixQrDesign === true
    );
  const { data: link } = { ...qrProps };
  const defaultLinkPrefix = "89.167.102.77:3000/pages/";

  useEffect(() => {
    if (location.pathname.includes("home")) {
      setEdit(false);
      resetState();
      resetToInitialState();
      authAxios
        .get("/api/qrcode_contact_app/generate_short_url_code")
        .then((res) => {
          setpathEnd(res.data.short_url_code);
          updateLink(res.data.short_url_code);
        });
    }
  }, []);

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
          onClick={() => setModalOpen(true)}
          className="whitespace-nowrap"
        >
          {isDefaultDbcMode ? "Save default page design" : "Save QR"}
        </ModernButton>
      </div>

      <SaveModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />

      {!qrShow && (
        // <div className="max-w-full p-4 md:p-5 box-border min-h-0">
          // <div
          //   className="min-h-[520px] relative w-full main-div shadow-lg shadow-black rounded-[30px] flex flex-col min-h-0"
          //   style={{
          //     borderWidth: "11px",
          //     borderColor: "black",
          //     borderStyle: "solid",
          //     backgroundColor: tempData.colors.primaryColor,
          //     height: "650px",
          //     maxHeight: "650px",
          //   }}
          // >
            <div className="hide-scrollbar rounded-3xl relative w-full flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain mt-5 mb-5">
              <CouponTemplate />
            </div>
          // </div>
        // </div>
      )}

      {!isDefaultDbcMode ? (
        <div>
          {qrShow && canEditQrStyle ? (
            <div className="w-full min-h-[520px] relative">
              <QRCustomization />
            </div>
          ) : null}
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

export default CouponPreview;
