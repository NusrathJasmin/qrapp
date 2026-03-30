import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { FormContext } from "../../../Context/DataContext";
import { QRContext } from "../../../Context/QRContext";
import copy from "../../../assets/images/svg/QR/copy.svg";
import eye from "../../../assets/images/svg/QR/eye.svg";
import qr from "../../../assets/images/svg/QR/qr.svg";
import office from "../../../assets/images/Templates/office.jpg";
import "../test.css";
import QRCustomization from "../../Home/DefaultQR";
import SaveUrlModal from "../SaveModal";
import TemplateOne from "../../TemplateModel/TemplateOne";
import TemplateContext from "../../../Context/TemplateContext";
import TemplateTWo from "../../TemplateModel/TemplateTwo";
import {
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { authAxios } from "../../../axiosInstance";
import TemplateThree from "../../TemplateModel/TemplateThree";
import GenerateVCard from "./AddToContact";
import Template from "../../TemplateModel/Template";
import ModernButton from "../../ui/ModernButton";
import AuthContext from "../../../Context/AuthContext";

function Result() {
  const [qrShow, setQRShow] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const { items, previewItems, designColor, resetToInitialState } =
    useContext(FormContext);
  const [save, setSave] = useState(false);
  const { updateLink, setpathEnd, edit, setEdit, resetState } =
    useContext(QRContext);
  const { userData } = useContext(AuthContext);

  const { id } = useParams();
  const location = useLocation();
  const isDefaultDbcMode =
    location.state?.mode === "default-dbc-design" ||
    location.pathname.includes("/dashboard/default-dbc-design");

  const userType = userData?.user_type;
  const userFixQrDesign = userData?.user_settings?.fix_qr_design;
  // Per requirement: if a normal User has fix_qr_design === false, do not allow QR edits.
  const canEditQrStyle =
    !(String(userType || "").toLowerCase() === "user" && userFixQrDesign === true);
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

  const { qrProps } = useContext(QRContext);
  const { data: link } = { ...qrProps };
  const defaultLinkPrefix = "89.167.102.77:3000/pages/";
  const { tempData } = useContext(TemplateContext);
  console.log(tempData, "template context");

  const openModal = () => {
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200/70 shadow-xl flex flex-col overflow-hidden">      {/* Link + copy */}
      <div className="px-4 py-3 md:px-5 md:py-4 border-b border-slate-200/60 bg-white/80 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] md:text-xs font-medium text-slate-500">
            {isDefaultDbcMode ? 'Url starts with' : 'Destination link'}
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

      {/* View toggle + save */}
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
          <div className="text-[11px] md:text-xs font-medium text-slate-600">
            {/* Preview only */}
          </div>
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
      <SaveUrlModal isOpen={isModalOpen} onClose={closeModal} />
      {/* phone preview  */}
      {!qrShow && (
        <div className="max-w-full p-4 md:p-5 box-border">
          <div
            className="min-h-[520px] relative w-full main-div shadow-lg shadow-black rounded-[30px]"
            style={{
              borderWidth: "11px",
              borderColor: "black",
              borderStyle: "solid",
              backgroundColor: tempData.colors.primaryColor,
              height: "650px",
            }}
          >
            <div className="hide-scrollbar rounded-3xl relative w-full h-full flex flex-col  items-center  overflow-y-scroll  ">
              {tempData?.id && (
                <Template id={tempData.id} items={previewItems || items} />
              )}
              <div
                className="sticky bottom-0"
                style={{
                  zIndex: 10,
                }}
              >
                {/* <GenerateVCard /> */}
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

export default Result;
