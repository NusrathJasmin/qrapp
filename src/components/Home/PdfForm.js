import React, { useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";
import { QRContext } from "../../Context/QRContext";
import { baseURL, buildPagesDestinationUrl } from "../../helpers/baseURL";
import { buildQrStylePayload } from "../../helpers/buildQrStylePayload";
import ModernButton from "../ui/ModernButton";
import Spinner from "../HelperComponents/spinner";

function resolveMediaUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^data:/i.test(s)) return s;
  try {
    const base = `${String(baseURL || "").replace(/\/+$/, "")}/`;
    const u = new URL(s.replace(/^\/+/, ""), base);
    return /^https?:$/.test(u.protocol) ? u.toString() : "";
  } catch {
    return "";
  }
}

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

function PdfForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const {
    qrProps,
    edit,
    setEdit,
    setEditItem,
    setQRType,
    updateQRProps,
    resetState,
    setpathEnd,
    updateLink,
    pathEnd,
  } = useContext(QRContext);

  const [sourceType, setSourceType] = useState("url");
  const [pdfUrl, setPdfUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [filesLoading, setFilesLoading] = useState(false);
  const [filesError, setFilesError] = useState("");
  const [pdfFiles, setPdfFiles] = useState([]);
  const [saveOpen, setSaveOpen] = useState(false);
  const [qrName, setQrName] = useState("");
  const [pdfItemTitle, setPdfItemTitle] = useState("");
  const [pdfItemSubtitle, setPdfItemSubtitle] = useState("");
  const [isDynamic, setIsDynamic] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const isEditPdfRoute = location.pathname.includes("editpdf");

  const selectedPdfData = useMemo(() => {
    if (sourceType === "upload") {
      return resolveMediaUrl(
        selectedFile?.file ||
          selectedFile?.url ||
          selectedFile?.media ||
          ""
      );
    }
    return String(pdfUrl || "").trim();
  }, [sourceType, selectedFile, pdfUrl]);

  useEffect(() => {
    let cancelled = false;
    authAxios
      .get("/api/qrcode_contact_app/generate_short_url_code")
      .then((res) => {
        if (cancelled) return;
        const code = res?.data?.short_url_code;
        if (!code) return;
        setpathEnd(code);
        updateLink(code);
      })
      .catch(() => {
        // Keep form usable even if short code generation fails
      });
    return () => {
      cancelled = true;
    };
  }, []);

  

  useEffect(() => {
    if (!isEditPdfRoute || !id) return;
    setIsEditLoading(true);
    let cancelled = false;
    authAxios
      .get(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`)
      .then((res) => {
        if (cancelled) return;
        const row = res?.data || {};
        const style = row?.style || {};
        const item = row?.pdf_item || {};

        setQrName(String(row?.name || ""));
        setIsDynamic(String(row?.qr_type || "").trim() === "Dynamic");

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

        const shortCode = String(row?.short_url_code || "").trim();
        if (shortCode) {
          setpathEnd(shortCode);
          updateLink(shortCode);
        } else if (row?.short_url) {
          updateQRProps("data", row.short_url);
        }

        if (item?.source_media_asset != null) {
          const source =
            typeof item.source_media_asset === "object"
              ? item.source_media_asset
              : {
                  id: item.source_media_asset,
                  original_filename: item?.title || "PDF",
                  name: item?.title || "PDF",
                };
          setSourceType("upload");
          setSelectedFile(source);
          setPdfUrl("");
        } else {
          setSourceType("url");
          setPdfUrl(String(item?.pdf_url || ""));
          setSelectedFile(null);
        }
        setPdfItemTitle(String(item?.title || ""));
        setPdfItemSubtitle(String(item?.subtitle || ""));
      })
      .catch(() => {
        toast.error("Unable to load PDF QR for editing.");
      })
      .finally(() => {
        if (!cancelled) setIsEditLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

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

  const openPicker = async () => {
    setPickerOpen(true);
    await loadPdfFiles();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sourceType === "url") {
      if (!String(pdfUrl || "").trim()) {
        toast.error("Enter a PDF URL.");
        return;
      }
    } else if (!selectedFile?.id) {
      toast.error("Select a PDF from My files.");
      return;
    }
    if (sourceType === "upload" && selectedFile) {
      setPdfItemTitle(
        selectedFile.original_filename || selectedFile.name || ""
      );
      setPdfItemSubtitle("");
    } else if (sourceType === "url") {
      const raw = String(pdfUrl || "").trim();
      try {
        const path = new URL(raw).pathname;
        const leaf = path.split("/").filter(Boolean).pop() || "";
        const withoutExt = leaf.replace(/\.pdf$/i, "");
        setPdfItemTitle(decodeURIComponent(withoutExt) || "PDF");
      } catch {
        setPdfItemTitle("PDF");
      }
      setPdfItemSubtitle("");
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
    const dataToSend = {
      page: "Pdf Item",
      name: qrName,
      qr_type: isDynamic ? "Dynamic" : "Static",
      short_url: buildPagesDestinationUrl(shortCode),
      short_url_code: shortCode,
      style: buildQrStylePayload(qrProps),
    };
    if (sourceType === "upload" && selectedFile?.id != null) {
      dataToSend.pdf_item = {
        source_media_asset: selectedFile.id,
        title:
          String(pdfItemTitle || "").trim() ||
          selectedFile.original_filename ||
          selectedFile.name ||
          "PDF",
        subtitle: String(pdfItemSubtitle || "").trim(),
        order: 0,
      };
    } else {
      dataToSend.pdf_item = {
        pdf_url: selectedPdfData,
        title: String(pdfItemTitle || "").trim() || "PDF",
        subtitle: String(pdfItemSubtitle || "").trim(),
        order: 0,
      };
    }
    setSaving(true);
    try {
      if (edit && id) {
        await authAxios.patch(
          `/api/qrcode_contact_app/qrcode_update_retrive/${id}`,
          dataToSend
        );
        toast.success("PDF QR updated");
        resetState();
        navigate("/dashboard");
      } else {
        await authAxios.post(
          "/api/qrcode_contact_app/qrcode_list_create",
          dataToSend
        );
        toast.success("PDF QR saved");
        resetState();
        // Clear both source inputs after successful save.
        setSelectedFile(null);
        setPdfUrl("");
        setQrName("");
        setPdfItemTitle("");
        setPdfItemSubtitle("");
        setIsDynamic(false);
        setSourceType("url");
      }
      setSaveOpen(false);
    } catch {
      toast.error("Error saving PDF QR");
      setSaveOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const showTitleFields =
    sourceType === "url" ||
    (sourceType === "upload" && selectedFile?.id != null);

  if (isEditPdfRoute && id && isEditLoading) {
    return (
      <div className="h-100 w-full md:w-full">
        <div className="p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70 min-h-[220px] flex items-center justify-center">
          <Spinner />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full md:w-4/6 mx-auto flex flex-col md:flex-1 md:min-w-0 md:h-full min-h-0">
      <div className="p-4 md:p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70 flex flex-col flex-1 md:h-full min-h-0 gap-5 md:gap-6">
        <div className="flex items-start gap-3 md:gap-3.5">
          <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center shrink-0">
            <span className="text-violet-700 font-bold">PDF</span>
          </div>
          <div className="space-y-1 md:space-y-1.5">
            <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
              PDF QR code
            </h2>
            <p className="text-[11px] md:text-xs text-slate-500">
              Share a PDF by URL or select one from My files.
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-slate-200/80 shrink-0" />

        <form
          className="flex flex-col flex-1 min-h-0 gap-6 md:gap-7 mb-0"
          onSubmit={handleSubmit}
        >
          <div className="p-5 md:p-6 bg-[#f7f5ff] rounded-2xl border border-slate-200/60 flex flex-col flex-1 min-h-0 gap-5 md:gap-6">
            <div className="space-y-1 md:space-y-1.5">
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                PDF SOURCE
              </p>
              <h3 className="text-sm font-semibold text-slate-900">
                Choose URL or uploaded file
              </h3>
            </div>

            <div className="inline-flex flex-wrap gap-2 md:gap-2.5">
              <button
                type="button"
                onClick={() => setSourceType("url")}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  sourceType === "url"
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                Enter URL
              </button>
              <button
                type="button"
                onClick={() => {
                  setSourceType("upload");
                  openPicker();
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  sourceType === "upload"
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                Choose from file
              </button>
            </div>

            {sourceType === "url" ? (
              <div className="space-y-2.5 md:space-y-3 pt-3 md:pt-4 border-t border-violet-200/40">
                <label className="block text-xs font-medium text-slate-700">
                  PDF URL
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/file.pdf"
                  className="w-full px-3 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                />
              </div>
            ) : (
              <div className="space-y-2.5 md:space-y-3 pt-3 md:pt-4 border-t border-violet-200/40">
                <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-5 min-h-16 md:min-h-[4.5rem] flex items-center">
                  <p className="text-xs text-slate-600">
                    {selectedFile
                      ? `Selected: ${selectedFile.original_filename || selectedFile.name || "PDF file"}`
                      : "No PDF selected yet."}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-center pt-2 md:pt-3 pb-8 md:pb-10 mt-auto">
            <ModernButton
              type="submit"
              fullWidth
              size="lg"
              variant="landingPrimary"
            >
              Save PDF QR code
            </ModernButton>
          </div>
        </form>
      </div>

      {pickerOpen ? (
        <div
          className="qr-save-portal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickerOpen(false);
          }}
        >
          <div
            className="qr-save-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="qr-save-close"
              onClick={() => setPickerOpen(false)}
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
              <h3 className="qr-save-title mt-1">Choose a PDF</h3>
              <p className="qr-save-subtitle">
                Select one of your uploaded PDF files.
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
                  pdfFiles.map((file) => (
                    <button
                      key={file.id}
                      type="button"
                      className="w-full text-left rounded-xl border border-slate-200 bg-white px-3 py-2 hover:border-violet-300 hover:bg-violet-50/30"
                      onClick={() => {
                        setSelectedFile(file);
                        setPickerOpen(false);
                      }}
                    >
                      <p className="text-sm font-medium text-slate-800 truncate">
                        {file.original_filename || file.name || "PDF"}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {file.file}
                      </p>
                    </button>
                  ))
                )}
              </div>
              <div className="qr-save-actions mt-5">
                <ModernButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setPickerOpen(false)}
                  className="flex-1 min-w-[140px]"
                >
                  Close
                </ModernButton>
                <ModernButton
                  type="button"
                  variant="landingPrimary"
                  size="md"
                  onClick={() => navigate("/dashboard?section=files")}
                  className="flex-1 min-w-[140px]"
                >
                  Upload new PDF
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
                SAVE PDF QR
              </p>
              <h3 className="qr-save-title mt-1">Name your PDF QR code</h3>
              <div className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    QR code name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Product catalog PDF"
                    className="qr-save-input"
                    value={qrName}
                    onChange={(e) => setQrName(e.target.value)}
                  />
                </div>
                {showTitleFields ? (
                  <>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-slate-700">
                        PDF display title
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Winter menu"
                        className="qr-save-input"
                        value={pdfItemTitle}
                        onChange={(e) => setPdfItemTitle(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-slate-700">
                        Subtitle (optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. subtea"
                        className="qr-save-input"
                        value={pdfItemSubtitle}
                        onChange={(e) => setPdfItemSubtitle(e.target.value)}
                      />
                    </div>
                  </>
                ) : null}
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-violet-600 focus:ring-violet-400"
                    checked={isDynamic}
                    onChange={(e) => setIsDynamic(e.target.checked)}
                  />
                  <span>Make this PDF QR dynamic (editable and trackable)</span>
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

export default PdfForm;
