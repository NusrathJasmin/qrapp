import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { QRContext } from "../../Context/QRContext";
import { ModalContext } from "../../Context/ModalContext";
import StylePopup from "../popup/StyleOptionsModal";
import { authAxios } from "../../axiosInstance";
import InfoPopup from "../popup/InfoPopup";
import GetQRCodeName from "../popup/GetQRCodeName";
import { toast } from "react-toastify";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { modifyImageURL } from "../../helpers/modifyImageUrl";
import ModernButton from "../ui/ModernButton";
import { buildQrStylePayload } from "../../helpers/buildQrStylePayload";

export default function InitialForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const {
    edit,
    qrProps,
    updateQRProps,
    Dynamic,
    setEdit,
    setDynamic,
    resetState,
    setQRType,
  } =
    useContext(QRContext);
  const { isPopupOpen, openPopup, closePopup, action, setAction } =
    useContext(ModalContext);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      isDynamic: false,
    },
  });
  const [isBasicInfoExpanded, setIsBasicInfoExpanded] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);
  const [savePopup, setSavePopup] = useState(false);
  const [url, setUrl] = useState("");
  const [isEditLoading, setIsEditLoading] = useState(false);
  // const modifyLogoURL = async (url) => {
  //   const tenant = Cookies.get("tenant");
  //   const secondMediaIndex =
  //     url.indexOf("media", url.indexOf("media") + 1) + "media".length;
  
  //   // Modifying the URL by appending tenant
  //   const newUrl = url.slice(0, secondMediaIndex) + "/" + tenant + url.slice(secondMediaIndex);
  
  //   // Converting to base64 and returning it
  //   const base64Result = await convertToBase64(newUrl); // Wait for the promise to resolve
  //   console.log(base64Result);  // Check if it's a base64 string or a Promise

  //   return base64Result;
  // };
  

  useEffect(() => {

    if (location.pathname.includes("editurl")) {
      setQRType("URL");
      setEdit(true);
    } else if (location.pathname.includes("editbusinesscard")) {
      setQRType("Digital Business Card");
      setEdit(true);
    } else if (location.pathname.includes("home")) {
      setEdit(false);
      resetState();
    }


    if (id) {
      setIsEditLoading(true);
      authAxios
        .get(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`)
        .then(async (res) => {
          console.log(res);
          setUrl(res.data.short_url);
          setDynamic(true);
          updateQRProps("data", res.data?.short_url);
          updateQRProps("color", res.data?.style?.dot_color);
          updateQRProps("dotType", res.data?.style?.dot_type);
          updateQRProps("cornerSquareType", res.data?.style?.eye_frame_type);
          updateQRProps("cornerSquareColor", res.data?.style?.eye_color);
          updateQRProps("cornerDotColor", res.data?.style?.eye_ball_color);
          updateQRProps("cornerDotType", res.data?.style?.eye_ball_type);
          updateQRProps("bgColor", res.data?.style?.bg_color);
          const base64Logo = await modifyImageURL(res.data?.style?.logo);
          updateQRProps("logo", base64Logo);        

          const style = res.data?.style || {};
          // Load the rest of the saved style so QR appearance is preserved on reload.
          if (style.qr_outline_shape !== undefined)
            updateQRProps("qrOutlineShape", style.qr_outline_shape);
          if (style.qr_outline_color !== undefined)
            updateQRProps("qrOutlineColor", style.qr_outline_color);
          if (style.qr_outline_thickness !== undefined)
            updateQRProps("qrOutlineThickness", style.qr_outline_thickness);
          if (style.qr_outline_dasharray !== undefined)
            updateQRProps("qrOutlineDasharray", style.qr_outline_dasharray);
          if (style.qr_outline_round !== undefined)
            updateQRProps("qrOutlineRound", style.qr_outline_round);
          if (style.qr_outline_decorations !== undefined)
            updateQRProps("qrOutlineDecorations", style.qr_outline_decorations);

          if (style.frame_svg_url !== undefined)
            updateQRProps("frameSvgUrl", style.frame_svg_url);
          if (style.frame_qr_inset_ratio !== undefined)
            updateQRProps("frameQrInsetRatio", style.frame_qr_inset_ratio);
          if (style.frame_qr_offset_x !== undefined)
            updateQRProps("frameQrOffsetX", style.frame_qr_offset_x);
          if (style.frame_qr_offset_y !== undefined)
            updateQRProps("frameQrOffsetY", style.frame_qr_offset_y);
          if (style.frame_qr_scale !== undefined)
            updateQRProps("frameQrScale", style.frame_qr_scale);

          if (style.bg_image !== undefined)
            updateQRProps("bgImage", style.bg_image);
          if (style.bg_image_fit !== undefined)
            updateQRProps("bgImageFit", style.bg_image_fit);
          if (style.bg_image_opacity !== undefined)
            updateQRProps("bgImageOpacity", style.bg_image_opacity);
        })
        .catch((error) => {
          setUrl("");
          toast.error(error.message);
        })
        .finally(() => {
          setIsEditLoading(false);
        });
    }
  
  }, [id]);

  const onSubmit = (data) => {
    if (!edit) {
      updateQRProps("data", data.url);
      // URL flow is always saved as static.
      setDynamic(false);
      setPopupOpen(false);
      setSavePopup(true);
    } else {
      const dataToSend = {
        // URL edit save should remain static as requested.
        qr_type: "Static",
        short_url: qrProps.data,
        style: buildQrStylePayload(qrProps),
      };
      console.log(dataToSend, qrProps);

      authAxios
        .patch(
          `/api/qrcode_contact_app/qrcode_update_retrive/${id}`,
          dataToSend
        )
        .then((res) => {
          toast.success("Url updated.");
          resetState()
          navigate("/home");
        })
        .catch((error) => {
          toast.error("Error updating url");
          resetState()
          navigate("/dashboard")
        });
    }
  };
  const handleChange = (e) => {
    setUrl(e.target.value);
    const newval = e.target.value;
    updateQRProps("data", newval);
  };
  if (id && isEditLoading) {
    return (
      <div className="h-full w-full min-w-0">
        <div className="p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70 min-h-[220px] flex items-center justify-center">
          <p className="text-sm text-slate-600">Loading saved QR data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full min-w-0">
      <div className="p-4 md:p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
              <span className="text-violet-700 font-bold">QR</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                QR Code Generator
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
                Create, customize and save trackable QR codes in a few clicks.
              </p>
            </div>
          </div>

          {/* <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => openPopup("color")}
              className="px-4 py-2 rounded-full text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
            >
              Customize
            </button>
            {isPopupOpen && (
              <StylePopup
                action={action}
                setAction={setAction}
                open={isPopupOpen}
                close={closePopup}
              />
            )}
          </div> */}
        </div>

        <div className="w-full h-px bg-slate-200/80 mt-12" />

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6 md:mb-5 p-2">
          <div className="p-4 md:p-5 bg-violet-50/60 rounded-2xl border border-violet-200/60">
            <div className="flex justify-between items-center gap-4">
              <h3 className="text-sm md:text-base font-medium text-slate-900">
                Basic Information
              </h3>
              {/* <button
                type="button"
                onClick={() => setIsBasicInfoExpanded(!isBasicInfoExpanded)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-violet-700 hover:border-violet-200 transition-colors"
                aria-label={isBasicInfoExpanded ? "Collapse section" : "Expand section"}
              >
                <span className="text-lg leading-none">
                  {isBasicInfoExpanded ? "–" : "+"}
                </span>
              </button> */}
            </div>

            {isBasicInfoExpanded && (
              <div className="mt-4 md:mt-5">
                <label className="block text-slate-700 text-xs md:text-sm font-medium mb-2">
                  Website or Page URL
                </label>
                <input
                  type="text"
                  placeholder="https://yourwebsite.com"
                  {...register("url", { required: true })}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
                  onChange={handleChange}
                  value={url}
                />

                {/* <div className="mt-4 flex items-start gap-3">
                  <input
                    type="checkbox"
                    {...register("isDynamic")}
                    checked={Dynamic}
                    onChange={(e) => {
                      const value = e.target.checked;
                      setDynamic(value);
                    }}
                    className="mt-0.5 w-4 h-4 text-violet-600 bg-white border-slate-300 rounded focus:ring-2 focus:ring-violet-500"
                  />
                  <div>
                    <p className="text-slate-700 text-xs md:text-sm font-medium leading-snug">
                      Make dynamic
                    </p>
                    <p className="text-slate-500 text-[11px] md:text-xs leading-snug">
                      Enable analytics and allow edits later without re-printing.
                    </p>
                  </div>
                </div> */}
              </div>
            )}
          </div>
          <div className="w-full h-px bg-slate-200/80" />

          <div className="space-y-3 md:mt-5 md:p-5">
            <p className="text-[11px] md:text-xs text-slate-500">
              Tip: use darker dot colors and a lighter background for best scan
              results.
            </p>
            <ModernButton
              type="submit"
              size="lg"
              variant="landingPrimary"
              fullWidth
            >
              Save QR Code
            </ModernButton>
          </div>

          {popupOpen && (
            <InfoPopup open={popupOpen} close={() => setPopupOpen(false)} />
          )}
          {savePopup && (
            <GetQRCodeName
              open={savePopup}
              onSuccess={() => {
                setUrl("");
                updateQRProps("data", "");
              }}
              close={() => {
                setSavePopup(false);
              }}
            />
          )}
        </form>
      </div>
    </div>
  );
}
