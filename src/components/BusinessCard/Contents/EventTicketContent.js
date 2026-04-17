import React, { useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { QRContext } from "../../../Context/QRContext";
import { authAxios } from "../../../axiosInstance";
import {
  eventTicketFieldPlaceholders,
  eventTicketFormDefaults,
} from "../../../helpers/eventTicketFormDefaults";
import { resolveUserMediaFileUrl } from "../../../helpers/UrlMaker";
import ToggleButton from "../../../helpers/ToggleButton";
import upload from "../../../assets/images/svg/QR/uplod.svg";
import { bcHelpText, bcInput, bcLabel, bcTextarea } from "./formTheme";

const logoUploadBoxClass =
  "w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-violet-50/40 flex items-center justify-center cursor-pointer hover:border-violet-300 hover:bg-violet-50/60 transition-colors p-2 disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:border-slate-200";

function looksLikeImage(item) {
  const mime = String(item?.mime_type || "").toLowerCase();
  if (mime.startsWith("image/")) return true;
  const name = String(
    item?.original_filename ||
      item?.name ||
      item?.file_name ||
      item?.filename ||
      item?.file ||
      ""
  ).toLowerCase();
  return /\.(jpe?g|png|gif|webp|bmp|svg)$/.test(name);
}

function EventTicketContent({ fields }) {
  const navigate = useNavigate();
  const { eventTicketHome, setEventTicketHome } = useContext(QRContext);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSelectedId, setPickerSelectedId] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [filesLoading, setFilesLoading] = useState(false);
  const [filesError, setFilesError] = useState("");
  const logoInputRef = useRef(null);

  const { register, watch, setValue } = useForm({
    defaultValues: {
      ...eventTicketFormDefaults,
      ...(fields || {}),
      ...eventTicketHome.fields,
    },
  });

  const formData = watch();
  const prevFormData = useRef(formData);

  useEffect(() => {
    const isDataChanged =
      JSON.stringify(prevFormData.current) !== JSON.stringify(formData);
    if (isDataChanged) {
      setEventTicketHome((prev) => ({ ...prev, fields: { ...formData } }));
      prevFormData.current = formData;
    }
  }, [formData, setEventTicketHome]);

  const handleToggleCardBackground = () => {
    setEventTicketHome((prev) => ({
      ...prev,
      show_card_background: !prev.show_card_background,
    }));
  };

  const handleToggleShowQr = () => {
    const next = !(eventTicketHome.fields?.show_qr_on_ticket ?? true);
    setValue("show_qr_on_ticket", next);
    setEventTicketHome((prev) => ({
      ...prev,
      fields: { ...prev.fields, show_qr_on_ticket: next },
    }));
  };

  const logoShow = eventTicketHome.fields?.show_logo_on_ticket ?? false;

  const handleLogoToggle = () => {
    const next = !logoShow;
    setValue("show_logo_on_ticket", next);
    setEventTicketHome((prev) => ({
      ...prev,
      fields: { ...prev.fields, show_logo_on_ticket: next },
    }));
  };

  const handleLogoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      setValue("logo_photo", dataUrl, { shouldDirty: true });
      setValue("logo_photo_link", "", { shouldDirty: true });
      setValue("logo_source_media_asset", null, { shouldDirty: true });
      setValue("logo_photo_filename", file.name || "", { shouldDirty: true });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const loadImageFiles = async () => {
    setFilesLoading(true);
    setFilesError("");
    try {
      const res = await authAxios.get("/api/qrcode_contact_app/user_media");
      const payload = res?.data;
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.results)
            ? payload.results
            : [];
      setImageFiles(list.filter(looksLikeImage));
    } catch {
      setFilesError("Unable to load your files right now.");
      setImageFiles([]);
    } finally {
      setFilesLoading(false);
    }
  };

  const openPicker = async () => {
    const currentId = eventTicketHome.fields?.source_media_asset ?? null;
    setPickerSelectedId(currentId);
    setPickerOpen(true);
    await loadImageFiles();
  };

  const closePicker = () => {
    setPickerOpen(false);
    setPickerSelectedId(null);
  };

  const applyPickedFile = () => {
    if (pickerSelectedId == null) return;
    const picked = imageFiles.find((f) => String(f.id) === String(pickerSelectedId));
    if (!picked) return;

    const url = resolveUserMediaFileUrl(picked.file || "");
    setValue("event_photo", url, { shouldDirty: true });
    setValue("event_photo_link", "", { shouldDirty: true });
    setValue("source_media_asset", picked.id, { shouldDirty: true });
    setValue(
      "event_photo_filename",
      picked.original_filename || picked.name || "",
      { shouldDirty: true }
    );
    closePicker();
  };

  const { onChange: onLinkRegChange, ...eventPhotoLinkReg } = register("event_photo_link");

  return (
    <div className="h-100 w-full md:w-full text-slate-700">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200/70 overflow-hidden flex flex-col">
        <div className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
              <span className="text-violet-700 font-bold text-[10px]">TKT</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                Event Ticket QR code
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
                Add ticket details for attendee, event, timing, venue, and display options.
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200/80 mt-5 mb-5" />

          <div className="bg-violet-50/40 w-full p-5 rounded-2xl border border-slate-200/70 flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-wider text-violet-700">
              EVENT DETAILS
            </p>
            <form className="space-y-4">

              <div className="flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                  <p className="text-sm font-medium text-slate-700">Brand Logo</p>
                  <ToggleButton isToggled={logoShow} onClick={handleLogoToggle} />
                </div>
                <div className="flex gap-3 items-center">
                  {formData.logo_photo ? (
                    <img
                      src={formData.logo_photo}
                      className="w-24 h-24 rounded-2xl object-contain bg-slate-50 border border-slate-200 p-1"
                      alt="Brand Logo"
                      style={{ opacity: logoShow ? 1 : 0.35 }}
                    />
                  ) : (
                    <div
                      className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/80 flex items-center justify-center text-[10px] text-slate-400 text-center px-2"
                      style={{ opacity: logoShow ? 1 : 0.35 }}
                    >
                      No logo
                    </div>
                  )}
                  <button
                    type="button"
                    className={logoUploadBoxClass}
                    onClick={() => logoInputRef.current?.click()}
                    disabled={!logoShow}
                    aria-label="Upload logo"
                    title={logoShow ? "Upload logo" : "Enable logo to upload"}
                  >
                    <img
                      src={upload}
                      className="max-h-full max-w-full w-6 h-6 shrink-0 object-contain opacity-70"
                      alt="Upload"
                    />
                    <input
                      type="file"
                      ref={logoInputRef}
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                  </button>
                </div>
              </div>

              <div>
                <label className={bcLabel} htmlFor="event_name">
                  Event name
                </label>
                <input
                  id="event_name"
                  placeholder={eventTicketFieldPlaceholders.event_name}
                  {...register("event_name")}
                  className={bcInput}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="customer_name">
                  Customer name
                </label>
                <input
                  id="customer_name"
                  placeholder={eventTicketFieldPlaceholders.customer_name}
                  {...register("customer_name")}
                  className={bcInput}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="description">
                  Description
                </label>
                <textarea
                  id="description"
                  placeholder={eventTicketFieldPlaceholders.description}
                  {...register("description")}
                  className={bcTextarea}
                />
              </div>
              <div>
                <label className={bcLabel} htmlFor="venue">
                  Venue
                </label>
                <input
                  id="venue"
                  placeholder={eventTicketFieldPlaceholders.venue}
                  {...register("venue")}
                  className={bcInput}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={bcLabel} htmlFor="start_time">
                    Start time
                  </label>
                  <input
                    id="start_time"
                    type="datetime-local"
                    title="Start date and time"
                    {...register("start_time")}
                    className={bcInput}
                  />
                </div>
                <div>
                  <label className={bcLabel} htmlFor="end_time">
                    End time
                  </label>
                  <input
                    id="end_time"
                    type="datetime-local"
                    title="End date and time"
                    {...register("end_time")}
                    className={bcInput}
                  />
                </div>
              </div>
              <div>
                <label className={bcLabel} htmlFor="event_photo_link">
                  Event photo <span className="font-normal normal-case tracking-normal">(URL or My files)</span>
                </label>
                <p className={bcHelpText}>
                  Paste an image URL, or pick an image you already uploaded in My files. To add a new file, open My files and upload it there first.
                </p>
                <div className="flex flex-col gap-2">
                  <input
                    id="event_photo_link"
                    type="text"
                    {...eventPhotoLinkReg}
                    onChange={(e) => {
                      onLinkRegChange(e);
                      const v = e.target.value;
                      setValue("event_photo", v.trim(), { shouldDirty: true });
                      setValue("source_media_asset", null, { shouldDirty: true });
                      setValue("event_photo_filename", "", { shouldDirty: true });
                    }}
                    className={bcInput}
                    placeholder={eventTicketFieldPlaceholders.event_photo_link}
                  />
                  <p className="text-xs text-slate-500">or</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={openPicker}
                      className="inline-flex rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
                    >
                      Choose from My files
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/dashboard?section=files")}
                      className="inline-flex rounded-xl border border-violet-300 px-4 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
                    >
                      Open My files to upload
                    </button>
                  </div>
                  {formData?.event_photo_filename ? (
                    <p className="text-xs text-slate-500 break-all">
                      Selected: {formData.event_photo_filename}
                    </p>
                  ) : null}
                  {formData?.source_media_asset && !formData?.event_photo_filename ? (
                    <p className="text-xs text-slate-500">Image selected from My files.</p>
                  ) : null}
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="px-4 md:px-6 pb-5">
          <div className="flex gap-2 mt-1 items-center">
            <p className="text-xs md:text-sm text-slate-700">Show QR on ticket</p>
            <ToggleButton
              isToggled={eventTicketHome.fields?.show_qr_on_ticket ?? true}
              onClick={handleToggleShowQr}
            />
          </div>
          <div className="flex gap-2 mt-3 items-center">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={eventTicketHome.show_card_background ?? true}
              onClick={handleToggleCardBackground}
            />
          </div>
        </div>
      </div>

      {pickerOpen ? (
        <div
          className="fixed inset-0 z-[90] bg-black/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePicker();
          }}
        >
          <div className="w-full max-w-2xl max-h-[80vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Select an image from My files</h3>
              <button
                type="button"
                onClick={closePicker}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:text-violet-700 hover:border-violet-300"
              >
                Close
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[58vh]">
              {filesLoading ? (
                <p className="text-sm text-slate-500">Loading files...</p>
              ) : filesError ? (
                <p className="text-sm text-rose-600">{filesError}</p>
              ) : imageFiles.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
                  No images in My files yet. Use “Open My files to upload” below, then return and choose your image.
                </div>
              ) : (
                <div className="space-y-2">
                  {imageFiles.map((f) => {
                    const selected = String(pickerSelectedId) === String(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setPickerSelectedId(f.id)}
                        className={`w-full text-left rounded-xl border p-3 ${
                          selected
                            ? "border-violet-500 bg-violet-50"
                            : "border-slate-200 hover:border-violet-300"
                        }`}
                      >
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {f.original_filename || f.name || "Image"}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{f.file || ""}</p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="px-5 py-4 border-t border-slate-200 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={closePicker}
                className="rounded-xl border border-violet-300 px-4 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate("/dashboard?section=files");
                  closePicker();
                }}
                className="rounded-xl border border-violet-300 px-4 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50"
              >
                Upload in My files
              </button>
              <button
                type="button"
                onClick={applyPickedFile}
                disabled={pickerSelectedId == null}
                className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Use selected image
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default EventTicketContent;
