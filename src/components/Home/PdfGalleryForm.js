import React, { useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { authAxios } from "../../axiosInstance";
import { QRContext } from "../../Context/QRContext";
import { buildPdfDestinationUrl } from "../../helpers/baseURL";
import ModernButton from "../ui/ModernButton";
import Spinner from "../HelperComponents/spinner";
import pdfIcon from "../../assets/images/Templates/pdf.png";
import nextIcon from "../../assets/images/svg/next-28.svg";
import { buildQrStylePayload } from "../../helpers/buildQrStylePayload";
import convertToBase64 from "../../helpers/ImageInBase64";
import ToggleButton from "../../helpers/ToggleButton";
import upload from "../../assets/images/svg/QR/uplod.svg";
import sampleLogo from "../../assets/images/Templates/twitr.png";
import deleteIcon from "../../assets/images/svg/QR/delete.svg";
import {
  mapPdfGalleryRowForPreview,
  pickPdfGallerySource,
} from "../TemplateModel/PdfTemplate";

function looksLikePdf(item) {
  const mime = String(item?.mime_type || "").toLowerCase();
  if (mime === "application/pdf") return true;
  const name = String(
    item?.original_filename ||
    item?.name ||
    item?.file_name ||
    item?.filename ||
    item?.file ||
    ""
  ).toLowerCase();
  return name.endsWith(".pdf");
}

function emptyGalleryRow() {
  return {
    key: uuidv4(),
    media: null,
    title: "",
    subtitle: "",
  };
}

function applyQrStyleFromApi(style, updateQRProps) {
  if (!style) return;
  if (style.dot_color !== undefined) updateQRProps("color", style.dot_color);
  if (style.dot_type !== undefined) updateQRProps("dotType", style.dot_type);
  if (style.eye_frame_type !== undefined)
    updateQRProps("cornerSquareType", style.eye_frame_type);
  if (style.eye_color !== undefined)
    updateQRProps("cornerSquareColor", style.eye_color);
  if (style.eye_ball_color !== undefined)
    updateQRProps("cornerDotColor", style.eye_ball_color);
  if (style.eye_ball_type !== undefined)
    updateQRProps("cornerDotType", style.eye_ball_type);
  if (style.bg_color !== undefined) updateQRProps("bgColor", style.bg_color);
  if (style.logo !== undefined) updateQRProps("logo", style.logo);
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
  if (style.bg_image !== undefined) updateQRProps("bgImage", style.bg_image);
  if (style.bg_image_fit !== undefined)
    updateQRProps("bgImageFit", style.bg_image_fit);
  if (style.bg_image_opacity !== undefined)
    updateQRProps("bgImageOpacity", style.bg_image_opacity);
}

function mapApiPdfItemToGalleryRow(pdf) {
  const sm = pdf?.source_media_asset;
  let media = null;
  if (sm && typeof sm === "object") {
    media = { ...sm };
  } else if (sm != null && sm !== "") {
    media = {
      id: sm,
      original_filename: pdf?.title || "PDF",
      name: pdf?.title || "PDF",
      file: pdf?.pdf_file || "",
    };
  } else {
    const previewShape = mapPdfGalleryRowForPreview(pdf);
    const file = String(previewShape.file || "").trim();
    const url = String(previewShape.url || "").trim();
    if (file || url) {
      media = {
        id: previewShape.id,
        file: file || undefined,
        url: url || undefined,
        original_filename: previewShape.original_filename,
        created_at: previewShape.created_at,
      };
    }
  }
  return {
    key: uuidv4(),
    media,
    title: String(pdf?.title ?? ""),
    subtitle: String(pdf?.subtitle ?? ""),
  };
}

function PdfGalleryForm() {
  const navigate = useNavigate();
  const {
    qrProps,
    resetState,
    setpathEnd,
    updateLink,
    updateQRProps,
    pathEnd,
    pdfGalleryTitle,
    setPdfGalleryTitle,
    pdfGalleryDescription,
    setPdfGalleryDescription,
    setPdfGallerySelectedFiles,
  } = useContext(QRContext);

  const [galleryItems, setGalleryItems] = useState(() => [emptyGalleryRow()]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerTargetKey, setPickerTargetKey] = useState(null);
  const [pickerSelectedId, setPickerSelectedId] = useState(null);
  const [filesLoading, setFilesLoading] = useState(false);
  const [filesError, setFilesError] = useState("");
  const [pdfFiles, setPdfFiles] = useState([]);
  const [saveOpen, setSaveOpen] = useState(false);
  const [qrName, setQrName] = useState("");
  const [isDynamic, setIsDynamic] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const logoInputRef = useRef(null);
  const [logoShow, setLogoShow] = useState(qrProps?.logoEnabled !== false);
  const [logoCache, setLogoCache] = useState("");
  const location = useLocation();
  const isEditPdfGalleryRoute = location.pathname.includes("editpdfgallery");
  const { id } = useParams();

  /* Edit load: deps id + route only (context updateQRProps identity changes every render). */
  useEffect(() => {
    if (!isEditPdfGalleryRoute || !id) return;
    setIsEditLoading(true);
    let cancelled = false;
    authAxios
      .get(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`)
      .then((res) => {
        if (cancelled) return;
        const row = res?.data || {};
        const pg = row.pdf_gallery;
        if (!pg) {
          toast.error("No PDF gallery data for this QR.");
          return;
        }

        setQrName(String(row?.name || ""));
        setIsDynamic(String(row?.qr_type || "").trim() === "Dynamic");

        const style = row?.style || {};
        applyQrStyleFromApi(style, updateQRProps);

        const styleLogo = String(style?.logo || "").trim();
        const galleryLogo = String(pg.logo || "").trim();
        const resolvedLogo = styleLogo || galleryLogo;
        if (resolvedLogo) {
          updateQRProps("logo", resolvedLogo);
          setLogoCache("");
        } else {
          updateQRProps("logo", "");
          setLogoCache("");
        }

        const logoEnabledRaw =
          pg.logoEnabled ?? pg.logo_enabled ?? style?.logoEnabled;
        const showLogo = logoEnabledRaw !== false;
        setLogoShow(showLogo);
        updateQRProps("logoEnabled", showLogo);

        setPdfGalleryTitle(String(pg.title ?? ""));
        setPdfGalleryDescription(String(pg.description ?? ""));

        const sources = pickPdfGallerySource(pg);
        const rows = sources.map(mapApiPdfItemToGalleryRow);
        setGalleryItems(rows.length ? rows : [emptyGalleryRow()]);

        const shortCode = String(row?.short_url_code || "").trim();
        if (shortCode) {
          setpathEnd(shortCode);
          updateLink(shortCode);
        } else if (row?.short_url) {
          updateQRProps("data", row.short_url);
        }
      })
      .catch(() => {
        toast.error("Unable to load PDF gallery for editing.");
      })
      .finally(() => {
        if (!cancelled) setIsEditLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, isEditPdfGalleryRoute]);

  useEffect(() => {
    if (isEditPdfGalleryRoute) return;
    authAxios
      .get("/api/qrcode_contact_app/generate_short_url_code")
      .then((res) => {
        const code = res?.data?.short_url_code;
        if (!code) return;
        setpathEnd(code);
        updateLink(code);
      })
      .catch(() => { });
  }, [isEditPdfGalleryRoute]);

  useEffect(() => {
    const forPreview = galleryItems
      .filter((row) => row.media)
      .map((row) => ({
        ...row.media,
        galleryTitle: row.title?.trim() || undefined,
        gallerySubtitle: row.subtitle?.trim() || undefined,
      }));
    setPdfGallerySelectedFiles(forPreview);
  }, [galleryItems, setPdfGallerySelectedFiles]);

  const loadPdfFiles = async () => {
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
      setPdfFiles(list.filter(looksLikePdf));
    } catch {
      setFilesError("Unable to load your files right now.");
      setPdfFiles([]);
    } finally {
      setFilesLoading(false);
    }
  };

  const openPickerForRow = async (rowKey, currentMediaId) => {
    setPickerTargetKey(rowKey);
    setPickerSelectedId(currentMediaId ?? null);
    setPickerOpen(true);
    await loadPdfFiles();
  };

  const closePicker = () => {
    setPickerOpen(false);
    setPickerTargetKey(null);
    setPickerSelectedId(null);
  };

  const applyPickedFile = () => {
    if (pickerTargetKey == null || pickerSelectedId == null) {
      toast.error("Select a PDF from the list.");
      return;
    }
    const file = pdfFiles.find((f) => String(f.id) === String(pickerSelectedId));
    if (!file) {
      toast.error("Could not apply selection.");
      return;
    }
    setGalleryItems((prev) =>
      prev.map((row) => {
        if (row.key !== pickerTargetKey) return row;
        const defaultTitle =
          file.original_filename || file.name || "PDF";
        return {
          ...row,
          media: file,
          title: row.title?.trim() ? row.title : defaultTitle,
          subtitle: row.subtitle ?? "",
        };
      })
    );
    closePicker();
  };

  const updateRow = (rowKey, patch) => {
    setGalleryItems((prev) =>
      prev.map((row) => (row.key === rowKey ? { ...row, ...patch } : row))
    );
  };

  const addGalleryRow = () => {
    setGalleryItems((prev) => [...prev, emptyGalleryRow()]);
  };

  const removeGalleryRow = (rowKey) => {
    setGalleryItems((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((row) => row.key !== rowKey);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ready = galleryItems.filter((row) => row.media?.id != null);
    if (!ready.length) {
      toast.error("Add at least one PDF (choose a file for each row you keep).");
      return;
    }
    setSaveOpen(true);
  };

  const handleSave = async () => {
    let shortCode = pathEnd;
    if (!shortCode) {
      try {
        const codeRes = await authAxios.get(
          "/api/qrcode_contact_app/generate_short_url_code"
        );
        shortCode = codeRes?.data?.short_url_code || "";
        if (shortCode) {
          setpathEnd(shortCode);
          updateLink(shortCode);
        }
      } catch {
        toast.error("Unable to generate short URL code.");
        return;
      }
    }
    if (!shortCode) {
      toast.error("Unable to generate short URL code.");
      return;
    }
    updateLink(shortCode);

    const itemsPayload = galleryItems
      .filter((row) => row.media?.id != null)
      .map((row, index) => ({
        source_media_asset: row.media.id,
        title:
          row.title?.trim() ||
          row.media.original_filename ||
          row.media.name ||
          "PDF",
        subtitle: row.subtitle?.trim() || "",
        order: index,
      }));

    let effectiveLogo = String(qrProps?.logo || logoCache || "").trim();
    if (logoShow && !effectiveLogo) {
      try {
        // Keep payload aligned with visible preview fallback logo.
        effectiveLogo = String((await convertToBase64(sampleLogo)) || "").trim();
      } catch {
        effectiveLogo = "";
      }
    }
    const qrPropsForSave = {
      ...qrProps,
      logo: logoShow ? effectiveLogo : "",
      logoEnabled: logoShow,
    };

    const dataToSend = {
      page: "Pdf Gallery",
      name: qrName,
      qr_type: isDynamic ? "Dynamic" : "Static",
      short_url: buildPdfDestinationUrl(shortCode),
      short_url_code: shortCode,
      pdf_gallery: {
        title: pdfGalleryTitle,
        description: pdfGalleryDescription,
        enable_component: true,
        items: itemsPayload,
        logo: logoShow ? effectiveLogo : "",
        logoEnabled: logoShow,
        order: 0
      },
      style: buildQrStylePayload(qrPropsForSave),
    };
    setSaving(true);
    try {
      if (isEditPdfGalleryRoute && id) {
        await authAxios.patch(
          `/api/qrcode_contact_app/qrcode_update_retrive/${id}`,
          dataToSend
        );
        toast.success("PDF Gallery QR updated");
        resetState();
        setLogoCache("");
        setGalleryItems([emptyGalleryRow()]);
        navigate("/dashboard");
      } else {
        await authAxios.post(
          "/api/qrcode_contact_app/qrcode_list_create",
          dataToSend
        );
        toast.success("PDF Gallery QR saved");
        resetState();
        setLogoCache("");
        setGalleryItems([emptyGalleryRow()]);
      }
      setSaveOpen(false);
    } catch {
      toast.error("Error saving PDF Gallery QR");
      setSaveOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const readyCount = galleryItems.filter((r) => r.media?.id != null).length;
  const uploadBoxClass =
    "w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-violet-50/40 flex items-center justify-center cursor-pointer hover:border-violet-300 hover:bg-violet-50/60 transition-colors p-2 disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:border-slate-200";

  const handleLogoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await convertToBase64(file);
      const next = String(base64 || "");
      setLogoCache(next);
      updateQRProps("logo", next);
      updateQRProps("logoEnabled", true);
      setLogoShow(true);
      toast.success("Logo applied to QR preview");
    } catch {
      toast.error("Unable to use this image as logo.");
    } finally {
      e.target.value = "";
    }
  };

  const handleLogoToggle = () => {
    const next = !logoShow;
    setLogoShow(next);
    updateQRProps("logoEnabled", next);
    if (!next) {
      // hide logo from QR preview but keep cached value
      setLogoCache(String(qrProps?.logo || logoCache || ""));
      updateQRProps("logo", "");
    } else {
      const restore = String(qrProps?.logo || logoCache || "");
      if (restore) updateQRProps("logo", restore);
    }
  };

  if (isEditPdfGalleryRoute && id && isEditLoading) {
    return (
      <div className="h-100 w-full md:w-full">
        <div className="p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70 min-h-[220px] flex items-center justify-center">
          <Spinner />
        </div>
      </div>
    );
  }

  return (
    <div className="h-100 w-full md:w-full">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200/70 overflow-hidden flex flex-col">
        <div className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
              <span className="text-violet-700 font-bold text-[10px]">PDFs</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                PDF Gallery QR code
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
                Set gallery heading, then add each PDF with its own title and subtitle.
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200/80 mt-5" />

          <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
            <div className="p-4 md:p-5 bg-[#f7f5ff] rounded-2xl border border-slate-200/60 space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-violet-700">
                  GALLERY
                </p>
                <h3 className="text-sm font-semibold text-slate-900 mt-0.5">
                  Heading and description
                </h3>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-700">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                  value={pdfGalleryTitle}
                  onChange={(e) => setPdfGalleryTitle(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-700">
                  Description
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                  value={pdfGalleryDescription}
                  onChange={(e) => setPdfGalleryDescription(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                  <p className="text-sm font-medium text-slate-700">Brand Logo</p>
                  <ToggleButton isToggled={logoShow} onClick={handleLogoToggle} />
                </div>
                <div className="flex gap-3 items-center">
                  <img
                    src={qrProps?.logo || logoCache || sampleLogo}
                    className="w-24 h-24 rounded-2xl object-contain bg-slate-50 border border-slate-200 p-1"
                    alt="Brand Logo"
                    style={{ opacity: logoShow ? 1 : 0.35 }}
                  />
                  <button
                    type="button"
                    className={uploadBoxClass}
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
                      accept="image/jpeg, image/png"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                  </button>
                </div>
              </div>

            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                PDF ITEMS
              </p>
              {galleryItems.map((row, idx) => (
                <div
                  key={row.key}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800">
                      PDF {idx + 1}
                    </span>
                    {galleryItems.length > 1 ? (
                      <button
                        type="button"
                        className="rounded-lg p-1 hover:bg-rose-50 transition-colors"
                        aria-label="Delete PDF item"
                        onClick={() => removeGalleryRow(row.key)}
                      >
                        <img src={deleteIcon} className="w-5" alt="Delete" />
                      </button>
                    ) : null}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-700">
                      Item title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Overview"
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                      value={row.title}
                      onChange={(e) =>
                        updateRow(row.key, { title: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-700">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Short blurb (optional)"
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                      value={row.subtitle}
                      onChange={(e) =>
                        updateRow(row.key, { subtitle: e.target.value })
                      }
                    />
                  </div>
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <ModernButton
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        openPickerForRow(row.key, row.media?.id ?? null)
                      }
                    >
                      {row.media ? "Change PDF" : "Choose PDF"}
                    </ModernButton>
                    {row.media ? (
                      <span className="text-[11px] text-slate-600 truncate max-w-[200px]">
                        {row.media.original_filename || row.media.name || "PDF"}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-500">
                        No file yet
                      </span>
                    )}
                  </div>
                </div>
              ))}

              <ModernButton
                type="button"
                variant="outline"
                size="sm"
                onClick={addGalleryRow}
              >
                Add more
              </ModernButton>
              <p className="text-[11px] text-slate-500">
                {readyCount
                  ? `${readyCount} PDF${readyCount === 1 ? "" : "s"} ready to save`
                  : "Choose at least one PDF to continue."}
              </p>
            </div>

            {readyCount > 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold tracking-wider text-violet-700">
                  PREVIEW
                </p>
                <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                  <h4 className="text-sm font-semibold text-slate-900">
                    {pdfGalleryTitle || "PDF Gallery"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {pdfGalleryDescription || "Description"}
                  </p>
                  <div className="mt-3">
                    {galleryItems
                      .filter((row) => row.media)
                      .map((row) => (
                        <div
                          key={row.key}
                          className="border-t border-slate-200 first:border-t-0"
                        >
                          <div className="py-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <img
                                src={pdfIcon}
                                className="w-9 shrink-0"
                                alt=""
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-medium text-slate-800 truncate">
                                  {row.title?.trim() ||
                                    row.media.original_filename ||
                                    row.media.name ||
                                    "PDF"}
                                </p>
                                {row.subtitle?.trim() ? (
                                  <p className="text-[11px] text-slate-500 truncate">
                                    {row.subtitle}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                            <img
                              src={nextIcon}
                              className="w-4 shrink-0 opacity-80"
                              alt=""
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            ) : null}

            <div className="flex justify-center my-8">
              <ModernButton
                type="submit"
                fullWidth
                size="lg"
                variant="landingPrimary"
              >
                Save PDF Gallery QR code
              </ModernButton>
            </div>
          </form>
        </div>
      </div>

      {pickerOpen ? (
        <div
          className="qr-save-portal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePicker();
          }}
        >
          <div
            className="qr-save-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="qr-save-close"
              onClick={closePicker}
              aria-label="Close"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="qr-save-card__body">
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                MY FILES
              </p>
              <h3 className="qr-save-title mt-1">Choose one PDF</h3>
              <p className="qr-save-subtitle">
                Pick a file for this item. Add more rows in the form to attach additional PDFs.
              </p>
              <div className="mt-4 max-h-[50vh] overflow-y-auto space-y-2">
                {filesLoading ? (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
                    Loading files...
                  </div>
                ) : filesError ? (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {filesError}
                  </div>
                ) : pdfFiles.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
                    No PDF found in My files.
                  </div>
                ) : (
                  pdfFiles.map((file) => {
                    const selected =
                      String(pickerSelectedId) === String(file.id);
                    return (
                      <button
                        key={file.id}
                        type="button"
                        className={`w-full text-left rounded-xl border px-3 py-2 transition ${selected
                            ? "border-violet-500 bg-violet-50 ring-1 ring-violet-400"
                            : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/30"
                          }`}
                        onClick={() => setPickerSelectedId(file.id)}
                      >
                        <p className="text-sm font-medium text-slate-800 truncate">
                          {file.original_filename || file.name || "PDF"}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {file.file}
                        </p>
                      </button>
                    );
                  })
                )}
              </div>
              <div className="qr-save-actions mt-5">
                <ModernButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={closePicker}
                  className="flex-1 min-w-[140px]"
                >
                  Close
                </ModernButton>
                <ModernButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => navigate("/dashboard?section=files")}
                  className="flex-1 min-w-[140px]"
                >
                  Upload in My files
                </ModernButton>
                <ModernButton
                  type="button"
                  variant="landingPrimary"
                  size="md"
                  onClick={applyPickedFile}
                  className="flex-1 min-w-[140px]"
                  disabled={pickerSelectedId == null}
                >
                  Use selected
                </ModernButton>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {saveOpen ? (
        <div
          className="qr-save-portal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSaveOpen(false);
          }}
        >
          <div
            className="qr-save-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="qr-save-close"
              onClick={() => setSaveOpen(false)}
              aria-label="Close"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="qr-save-card__body">
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                SAVE PDF GALLERY QR
              </p>
              <h3 className="qr-save-title mt-1">
                Name your PDF Gallery QR code
              </h3>
              <div className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    QR code name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Product PDF collection"
                    className="qr-save-input"
                    value={qrName}
                    onChange={(e) => setQrName(e.target.value)}
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-violet-600 focus:ring-violet-400"
                    checked={isDynamic}
                    onChange={(e) => setIsDynamic(e.target.checked)}
                  />
                  <span>Make this gallery QR dynamic (editable and trackable)</span>
                </label>
              </div>
              <div className="qr-save-actions mt-5">
                <ModernButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setSaveOpen(false)}
                  className="flex-1 min-w-[140px]"
                >
                  Cancel
                </ModernButton>
                <ModernButton
                  type="button"
                  variant="landingPrimary"
                  size="md"
                  onClick={handleSave}
                  className="flex-1 min-w-[140px]"
                  disabled={saving || !qrName?.trim()}
                >
                  {saving ? <Spinner /> : "Save"}
                </ModernButton>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default PdfGalleryForm;
