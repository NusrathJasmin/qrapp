import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import upload from "../../../assets/images/svg/QR/uplod.svg";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import ToggleButton from "../../../helpers/ToggleButton";
import { setCouponData, selectCouponData } from "../../../Store/Coupon";
import { bcHelpText, bcInput, bcLabel, bcTextarea } from "./formTheme";

const logoUploadBoxClass =
  "w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-violet-50/40 flex items-center justify-center cursor-pointer hover:border-violet-300 hover:bg-violet-50/60 transition-colors p-2";

const logoDeleteBtnClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-600 shadow-sm hover:bg-rose-50 hover:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-400/50 transition-colors";

function buildFormDefaults(couponData, fields) {
  return { ...couponData, ...(fields || {}) };
}

function CouponContent({ fields }) {
  const dispatch = useDispatch();
  const couponData = useSelector(selectCouponData);
  const logoInputRef = useRef(null);

  const { register, watch, setValue } = useForm({
    defaultValues: buildFormDefaults(couponData, fields),
  });

  const formData = watch();
  const prevReduxPayload = useRef(null);

  const handleLogoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      setValue("company_logo", dataUrl, { shouldDirty: true });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleClearLogo = () => {
    setValue("company_logo", "", { shouldDirty: true });
  };

  const handleToggleCardBackground = () => {
    setValue("show_card_background", !formData.show_card_background, {
      shouldDirty: true,
    });
  };

  const handleToggleEnableComponent = () => {
    setValue("enable_component", !formData.enable_component, { shouldDirty: true });
  };

  useEffect(() => {
    const reduxPayload = {
      ...formData,
      order:
        formData.order === "" || formData.order === null || formData.order === undefined
          ? 0
          : Number(formData.order),
      show_card_background: Boolean(formData.show_card_background),
      enable_component: Boolean(formData.enable_component),
    };

    const changed =
      JSON.stringify(prevReduxPayload.current) !== JSON.stringify(reduxPayload);
    if (changed) {
      dispatch(setCouponData(reduxPayload));
      prevReduxPayload.current = reduxPayload;
    }
  }, [formData, dispatch]);

  return (
    <div className="h-100 w-full md:w-full text-slate-700">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200/70 overflow-hidden flex flex-col">
        <div className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
              <span className="text-violet-700 font-bold text-[10px]">CPN</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                Coupon QR code
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
                Company, offer, dates, and terms sync to the preview as you edit.
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200/80 mt-5 mb-5" />

          <div className="bg-violet-50/40 w-full p-5 rounded-2xl border border-slate-200/70 flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-wider text-violet-700">
              COUPON DETAILS
            </p>
            <form className="space-y-4">
              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium text-slate-700">Company logo</p>
                <div className="flex flex-wrap gap-3 items-center">
                  {formData.company_logo ? (
                    <img
                      src={formData.company_logo}
                      className="w-24 h-24 rounded-2xl object-contain bg-slate-50 border border-slate-200 p-1"
                      alt="Company logo"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/80 flex items-center justify-center text-[10px] text-slate-400 text-center px-2">
                      No logo
                    </div>
                  )}
                  <button
                    type="button"
                    className={logoUploadBoxClass}
                    onClick={() => logoInputRef.current?.click()}
                    aria-label="Upload company logo"
                  >
                    <img
                      src={upload}
                      className="max-h-full max-w-full w-6 h-6 shrink-0 object-contain opacity-70"
                      alt=""
                    />
                    <input
                      type="file"
                      ref={logoInputRef}
                      accept="image/jpeg,image/png,image/webp,image/svg+xml"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                  </button>
                  {formData.company_logo ? (
                    <button
                      type="button"
                      onClick={handleClearLogo}
                      className={logoDeleteBtnClass}
                      aria-label="Delete company logo"
                      title="Delete logo"
                    >
                      <img src={deleteIcon} className="w-5 h-5" alt="" />
                    </button>
                  ) : null}
                </div>
                <p className={bcHelpText}>Shown on the coupon card (stored as data URL).</p>
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_company_name">
                  Company name
                </label>
                <input
                  id="coupon_company_name"
                  placeholder="Brand or store name"
                  {...register("company_name")}
                  className={bcInput}
                />
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_headline">
                  Headline
                </label>
                <input
                  id="coupon_headline"
                  placeholder="Mega Sale Offer"
                  {...register("headline")}
                  className={bcInput}
                />
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_description">
                  Description
                </label>
                <textarea
                  id="coupon_description"
                  placeholder="Short promo copy"
                  {...register("description")}
                  className={bcTextarea}
                />
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_sale_badge">
                  Sale badge text
                </label>
                <input
                  id="coupon_sale_badge"
                  placeholder="50% OFF"
                  {...register("sale_badge_text")}
                  className={bcInput}
                />
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_id">
                  Coupon ID / code
                </label>
                <input
                  id="coupon_id"
                  placeholder="PROMO2026"
                  {...register("coupon_id")}
                  className={bcInput}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={bcLabel} htmlFor="coupon_valid_from">
                    Valid from
                  </label>
                  <input
                    id="coupon_valid_from"
                    type="date"
                    {...register("valid_from")}
                    className={bcInput}
                  />
                </div>
                <div>
                  <label className={bcLabel} htmlFor="coupon_valid_to">
                    Valid to
                  </label>
                  <input
                    id="coupon_valid_to"
                    type="date"
                    {...register("valid_to")}
                    className={bcInput}
                  />
                </div>
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_terms">
                  Terms and conditions
                </label>
                <textarea
                  id="coupon_terms"
                  placeholder="Validity rules, exclusions…"
                  {...register("terms_and_conditions")}
                  className={bcTextarea}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={bcLabel} htmlFor="coupon_button_label">
                    Button label
                  </label>
                  <input
                    id="coupon_button_label"
                    placeholder="Shop Now"
                    {...register("button_label")}
                    className={bcInput}
                  />
                </div>
                <div>
                  <label className={bcLabel} htmlFor="coupon_button_link">
                    Button link
                  </label>
                  <input
                    id="coupon_button_link"
                    type="url"
                    placeholder="https://..."
                    {...register("button_link")}
                    className={bcInput}
                  />
                </div>
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_address">
                  Address
                </label>
                <input
                  id="coupon_address"
                  placeholder="Business address"
                  {...register("address")}
                  className={bcInput}
                />
              </div>

              <div>
                <label className={bcLabel} htmlFor="coupon_map_url">
                  Google Maps URL
                </label>
                <input
                  id="coupon_map_url"
                  type="url"
                  placeholder="https://maps.google.com/..."
                  {...register("google_map_url")}
                  className={bcInput}
                />
              </div>

        
            </form>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default CouponContent;
