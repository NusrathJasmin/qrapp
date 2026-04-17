import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import upload from "../../../assets/images/svg/QR/uplod.svg";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import {
  setEventData,
  selectEventData,
} from "../../../Store/Event";
import { bcHelpText, bcInput, bcLabel, bcTextarea } from "./formTheme";

const logoUploadBoxClass =
  "w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-violet-50/40 flex items-center justify-center cursor-pointer hover:border-violet-300 hover:bg-violet-50/60 transition-colors p-2";

const logoDeleteBtnClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-600 shadow-sm hover:bg-rose-50 hover:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-400/50 transition-colors";

function isoToDatetimeLocal(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function datetimeLocalToIso(local) {
  if (!local || String(local).trim() === "") return "";
  const d = new Date(local);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString();
}

function buildFormDefaults(eventData, fields) {
  const base = { ...eventData, ...(fields || {}) };
  return {
    ...base,
    start_datetime: isoToDatetimeLocal(base.start_datetime),
    end_datetime: isoToDatetimeLocal(base.end_datetime),
  };
}

function EventContent({ fields }) {
  const dispatch = useDispatch();
  const eventData = useSelector(selectEventData);
  const logoInputRef = useRef(null);

  const { register, watch, setValue } = useForm({
    defaultValues: buildFormDefaults(eventData, fields),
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
      setValue("brand_logo", dataUrl, { shouldDirty: true });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleClearLogo = () => {
    setValue("brand_logo", "", { shouldDirty: true });
  };

  useEffect(() => {
    const reduxPayload = {
      ...formData,
      start_datetime: datetimeLocalToIso(formData.start_datetime),
      end_datetime: datetimeLocalToIso(formData.end_datetime),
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
      dispatch(setEventData(reduxPayload));
      prevReduxPayload.current = reduxPayload;
    }
  }, [formData, dispatch]);

  return (
    <div className="h-100 w-full md:w-full text-slate-700">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200/70 overflow-hidden flex flex-col">
        <div className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
              <span className="text-violet-700 font-bold text-[10px]">EVT</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                Event QR code
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
                Add organizer, schedule, location, and a registration link. Changes update the
                preview as you type.
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200/80 mt-5 mb-5" />

          <div className="bg-violet-50/40 w-full p-5 rounded-2xl border border-slate-200/70 flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-wider text-violet-700">EVENT DETAILS</p>
            <form className="space-y-4">
              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium text-slate-700">Brand logo</p>
                <div className="flex flex-wrap gap-3 items-center">
                  {formData.brand_logo ? (
                    <img
                      src={formData.brand_logo}
                      className="w-24 h-24 rounded-2xl object-contain bg-slate-50 border border-slate-200 p-1"
                      alt="Brand logo"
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
                    aria-label="Upload brand logo"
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
                  {formData.brand_logo ? (
                    <button
                      type="button"
                      onClick={handleClearLogo}
                      className={logoDeleteBtnClass}
                      aria-label="Delete brand logo"
                      title="Delete logo"
                    >
                      <img src={deleteIcon} className="w-5 h-5" alt="" />
                    </button>
                  ) : null}
                </div>
                <p className={bcHelpText}>Optional image shown on the event card (stored as data URL).</p>
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_organizer">
                  Organizer
                </label>
                <input
                  id="event_organizer"
                  placeholder="Company or host name"
                  {...register("organizer")}
                  className={bcInput}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_title">
                  Title
                </label>
                <input
                  id="event_title"
                  placeholder="Event name"
                  {...register("title")}
                  className={bcInput}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_summary">
                  Summary
                </label>
                <textarea
                  id="event_summary"
                  placeholder="Short description for listings and cards"
                  {...register("summary")}
                  className={bcTextarea}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_about">
                  About
                </label>
                <textarea
                  id="event_about"
                  placeholder="Full details, agenda, or what to expect"
                  {...register("about")}
                  className={bcTextarea}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={bcLabel} htmlFor="event_start">
                    Start
                  </label>
                  <input
                    id="event_start"
                    type="datetime-local"
                    title="Start date and time"
                    {...register("start_datetime")}
                    className={bcInput}
                  />
                </div>
                <div>
                  <label className={bcLabel} htmlFor="event_end">
                    End
                  </label>
                  <input
                    id="event_end"
                    type="datetime-local"
                    title="End date and time"
                    {...register("end_datetime")}
                    className={bcInput}
                  />
                </div>
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_address">
                  Address / venue
                </label>
                <input
                  id="event_address"
                  placeholder="Venue name and city"
                  {...register("address")}
                  className={bcInput}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_map_url">
                  Google Maps URL
                </label>
                <input
                  id="event_map_url"
                  type="url"
                  placeholder="https://maps.google.com/..."
                  {...register("google_map_url")}
                  className={bcInput}
                />
                <p className={bcHelpText}>Link to directions or pinned location.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={bcLabel} htmlFor="event_button_label">
                    Button label
                  </label>
                  <input
                    id="event_button_label"
                    placeholder="Register Now"
                    {...register("button_label")}
                    className={bcInput}
                  />
                </div>
                <div>
                  <label className={bcLabel} htmlFor="event_button_link">
                    Button link
                  </label>
                  <input
                    id="event_button_link"
                    type="url"
                    placeholder="https://..."
                    {...register("button_link")}
                    className={bcInput}
                  />
                </div>
              </div>
            
            </form>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default EventContent;
