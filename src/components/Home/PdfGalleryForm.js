const _jsxFileName = "/home/QRapp/landing_page/src/components/Home/PdfGalleryForm.js";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";
import { QRContext } from "../../Context/QRContext";
import {
  baseURL,
  buildPdfDestinationUrl,
} from "../../helpers/baseURL";
import ModernButton from "../ui/ModernButton";
import Spinner from "../HelperComponents/spinner";
import pdfIcon from "../../assets/images/Templates/pdf.png";
import nextIcon from "../../assets/images/svg/next-28.svg";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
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
  const mime = String((item === null || item === void 0 ? void 0 : item.mime_type) || "").toLowerCase();
  if (mime === "application/pdf") return true;
  const name = String((item === null || item === void 0 ? void 0 : item.original_filename) || (item === null || item === void 0 ? void 0 : item.name) || (item === null || item === void 0 ? void 0 : item.file_name) || (item === null || item === void 0 ? void 0 : item.filename) || (item === null || item === void 0 ? void 0 : item.file) || "").toLowerCase();
  return name.endsWith(".pdf");
}
function PdfGalleryForm() {
  const navigate = useNavigate();
  const {
    qrProps,
    resetState,
    setpathEnd,
    updatePdfLink,
    pathEnd
  } = useContext(QRContext);
  const [profileTitle, setProfileTitle] = useState("PDF Gallery");
  const [profileDescription, setProfileDescription] = useState("Browse and open attached PDFs.");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [filesLoading, setFilesLoading] = useState(false);
  const [filesError, setFilesError] = useState("");
  const [pdfFiles, setPdfFiles] = useState([]);
  const [checkedIds, setCheckedIds] = useState(new Set());
  const [saveOpen, setSaveOpen] = useState(false);
  const [qrName, setQrName] = useState("");
  const [isDynamic, setIsDynamic] = useState(false);
  const [saving, setSaving] = useState(false);
  const firstPdfUrl = useMemo(() => {
    var _selectedFiles$, _selectedFiles$2;
    return resolveMediaUrl(((_selectedFiles$ = selectedFiles[0]) === null || _selectedFiles$ === void 0 ? void 0 : _selectedFiles$.file) || ((_selectedFiles$2 = selectedFiles[0]) === null || _selectedFiles$2 === void 0 ? void 0 : _selectedFiles$2.url) || "");
  }, [selectedFiles]);
  useEffect(() => {
    authAxios.get("/api/qrcode_contact_app/generate_short_url_code").then(res => {
      var _res$data;
      const code = res === null || res === void 0 ? void 0 : (_res$data = res.data) === null || _res$data === void 0 ? void 0 : _res$data.short_url_code;
      if (!code) return;
      setpathEnd(code);
      updatePdfLink(code);
    }).catch(() => {
      // Keep form usable even if short code generation fails
    });
  }, [setpathEnd, updatePdfLink]);
  const loadPdfFiles = async () => {
    setFilesLoading(true);
    setFilesError("");
    try {
      const res = await authAxios.get("/api/qrcode_contact_app/user_media");
      const payload = res === null || res === void 0 ? void 0 : res.data;
      const list = Array.isArray(payload) ? payload : Array.isArray(payload === null || payload === void 0 ? void 0 : payload.data) ? payload.data : Array.isArray(payload === null || payload === void 0 ? void 0 : payload.results) ? payload.results : [];
      const onlyPdf = list.filter(looksLikePdf);
      setPdfFiles(onlyPdf);
      setCheckedIds(new Set(selectedFiles.map(f => String(f.id)).filter(Boolean)));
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
  const toggleChecked = id => {
    setCheckedIds(prev => {
      const next = new Set(prev);
      const key = String(id);
      if (next.has(key)) next.delete(key);else next.add(key);
      return next;
    });
  };
  const applyPickedFiles = () => {
    const selected = pdfFiles.filter(f => checkedIds.has(String(f.id)));
    setSelectedFiles(selected);
    setPickerOpen(false);
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (!selectedFiles.length) {
      toast.error("Choose at least one PDF from file picker.");
      return;
    }
    if (selectedFiles.some(f => f.id == null)) {
      toast.error("Each PDF must be selected from My files.");
      return;
    }
    setSaveOpen(true);
  };
  const handleSave = async () => {
    let shortCode = pathEnd;
    if (!shortCode) {
      try {
        var _codeRes$data;
        const codeRes = await authAxios.get("/api/qrcode_contact_app/generate_short_url_code");
        shortCode = (codeRes === null || codeRes === void 0 ? void 0 : (_codeRes$data = codeRes.data) === null || _codeRes$data === void 0 ? void 0 : _codeRes$data.short_url_code) || "";
        if (shortCode) {
          setpathEnd(shortCode);
          updatePdfLink(shortCode);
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
    updatePdfLink(shortCode);
    const pdfItems = selectedFiles.map((file, index) => ({
      source_media_asset: file.id,
      title: file.original_filename || file.name || "PDF",
      subtitle: "",
      order: index
    }));
    const dataToSend = {
      page: "PDF Gallery",
      name: qrName,
      qr_type: isDynamic ? "Dynamic" : "Static",
      short_url: buildPdfDestinationUrl(shortCode),
      short_url_code: shortCode,
      pdf_gallery: {
        title: profileTitle,
        description: profileDescription,
        pdf_items: pdfItems
      },
      style: {
        dot_color: qrProps.color,
        eye_color: qrProps.cornerSquareColor,
        eye_ball_color: qrProps.cornerDotColor,
        bg_color: qrProps.bgColor,
        dot_type: qrProps.dotType,
        eye_frame_type: qrProps.cornerSquareType,
        eye_ball_type: qrProps.cornerDotType,
        custom_css: "",
        logo: qrProps.logo
      }
    };
    setSaving(true);
    try {
      await authAxios.post("/api/qrcode_contact_app/qrcode_list_create", dataToSend);
      toast.success("PDF Gallery QR saved");
      resetState();
      setSaveOpen(false);
    } catch {
      toast.error("Error saving PDF Gallery QR");
      setSaveOpen(false);
    } finally {
      setSaving(false);
    }
  };
  return /*#__PURE__*/_jsxDEV("div", {
    className: "h-100 w-full md:w-4/6 mx-auto",
    children: [/*#__PURE__*/_jsxDEV("div", {
      className: "p-4 md:p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70",
      children: [/*#__PURE__*/_jsxDEV("div", {
        className: "flex items-start gap-3",
        children: [/*#__PURE__*/_jsxDEV("div", {
          className: "h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center",
          children: /*#__PURE__*/_jsxDEV("span", {
            className: "text-violet-700 font-bold text-[10px]",
            children: "PDFs"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 208,
            columnNumber: 13
          }, this)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 207,
          columnNumber: 11
        }, this), /*#__PURE__*/_jsxDEV("div", {
          children: [/*#__PURE__*/_jsxDEV("h2", {
            className: "text-lg md:text-2xl font-semibold text-slate-900 tracking-tight",
            children: "PDF Gallery QR code"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 211,
            columnNumber: 13
          }, this), /*#__PURE__*/_jsxDEV("p", {
            className: "text-[11px] md:text-xs text-slate-500 mt-0.5",
            children: "Add profile details and select multiple PDF files."
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 214,
            columnNumber: 13
          }, this)]
        }, void 0, true, {
          fileName: _jsxFileName,
          lineNumber: 210,
          columnNumber: 11
        }, this)]
      }, void 0, true, {
        fileName: _jsxFileName,
        lineNumber: 206,
        columnNumber: 9
      }, this), /*#__PURE__*/_jsxDEV("div", {
        className: "w-full h-px bg-slate-200/80 mt-5"
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 220,
        columnNumber: 9
      }, this), /*#__PURE__*/_jsxDEV("form", {
        className: "mt-6 space-y-6",
        onSubmit: handleSubmit,
        children: [/*#__PURE__*/_jsxDEV("div", {
          className: "p-4 md:p-5 bg-[#f7f5ff] rounded-2xl border border-slate-200/60 space-y-4",
          children: [/*#__PURE__*/_jsxDEV("div", {
            children: [/*#__PURE__*/_jsxDEV("p", {
              className: "text-xs font-semibold tracking-wider text-violet-700",
              children: "PROFILE"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 225,
              columnNumber: 15
            }, this), /*#__PURE__*/_jsxDEV("h3", {
              className: "text-sm font-semibold text-slate-900 mt-0.5",
              children: "Gallery heading and description"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 226,
              columnNumber: 15
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 224,
            columnNumber: 13
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "space-y-2",
            children: [/*#__PURE__*/_jsxDEV("label", {
              className: "block text-xs font-medium text-slate-700",
              children: "Title"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 232,
              columnNumber: 15
            }, this), /*#__PURE__*/_jsxDEV("input", {
              type: "text",
              className: "w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition",
              value: profileTitle,
              onChange: e => setProfileTitle(e.target.value)
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 233,
              columnNumber: 15
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 231,
            columnNumber: 13
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "space-y-2",
            children: [/*#__PURE__*/_jsxDEV("label", {
              className: "block text-xs font-medium text-slate-700",
              children: "Description"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 241,
              columnNumber: 15
            }, this), /*#__PURE__*/_jsxDEV("input", {
              type: "text",
              className: "w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition",
              value: profileDescription,
              onChange: e => setProfileDescription(e.target.value)
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 242,
              columnNumber: 15
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 240,
            columnNumber: 13
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "pt-1",
            children: [/*#__PURE__*/_jsxDEV(ModernButton, {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: openPicker,
              children: "Choose PDF files"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 251,
              columnNumber: 15
            }, this), /*#__PURE__*/_jsxDEV("p", {
              className: "mt-2 text-[11px] text-slate-500",
              children: selectedFiles.length ? `${selectedFiles.length} file${selectedFiles.length === 1 ? "" : "s"} selected` : "No PDF selected yet."
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 254,
              columnNumber: 15
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 250,
            columnNumber: 13
          }, this)]
        }, void 0, true, {
          fileName: _jsxFileName,
          lineNumber: 223,
          columnNumber: 11
        }, this), /*#__PURE__*/_jsxDEV("div", {
          className: "rounded-2xl border border-slate-200 bg-white p-4",
          children: [/*#__PURE__*/_jsxDEV("p", {
            className: "text-xs font-semibold tracking-wider text-violet-700",
            children: "PREVIEW"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 263,
            columnNumber: 13
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "mt-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3",
            children: [/*#__PURE__*/_jsxDEV("h4", {
              className: "text-sm font-semibold text-slate-900",
              children: profileTitle || "PDF Gallery"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 265,
              columnNumber: 15
            }, this), /*#__PURE__*/_jsxDEV("p", {
              className: "text-xs text-slate-500 mt-0.5",
              children: profileDescription || "Description"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 266,
              columnNumber: 15
            }, this), /*#__PURE__*/_jsxDEV("div", {
              className: "mt-3",
              children: selectedFiles.length === 0 ? /*#__PURE__*/_jsxDEV("div", {
                className: "rounded-xl border border-dashed border-slate-300 bg-white px-3 py-4 text-center text-xs text-slate-500",
                children: "Select PDF files to preview gallery items."
              }, void 0, false, {
                fileName: _jsxFileName,
                lineNumber: 271,
                columnNumber: 19
              }, this) : selectedFiles.map(file => /*#__PURE__*/_jsxDEV("div", {
                className: "border-t border-slate-200 first:border-t-0",
                children: /*#__PURE__*/_jsxDEV("div", {
                  className: "py-2.5 flex items-center justify-between gap-2",
                  children: [/*#__PURE__*/_jsxDEV("div", {
                    className: "flex items-center gap-2 min-w-0",
                    children: [/*#__PURE__*/_jsxDEV("img", {
                      src: pdfIcon,
                      className: "w-9 shrink-0",
                      alt: "pdf"
                    }, void 0, false, {
                      fileName: _jsxFileName,
                      lineNumber: 279,
                      columnNumber: 27
                    }, this), /*#__PURE__*/_jsxDEV("p", {
                      className: "text-xs font-medium text-slate-800 truncate",
                      children: file.original_filename || file.name || "PDF"
                    }, void 0, false, {
                      fileName: _jsxFileName,
                      lineNumber: 280,
                      columnNumber: 27
                    }, this)]
                  }, void 0, true, {
                    fileName: _jsxFileName,
                    lineNumber: 278,
                    columnNumber: 25
                  }, this), /*#__PURE__*/_jsxDEV("img", {
                    src: nextIcon,
                    className: "w-4 shrink-0 opacity-80",
                    alt: ""
                  }, void 0, false, {
                    fileName: _jsxFileName,
                    lineNumber: 284,
                    columnNumber: 25
                  }, this)]
                }, void 0, true, {
                  fileName: _jsxFileName,
                  lineNumber: 277,
                  columnNumber: 23
                }, this)
              }, file.id, false, {
                fileName: _jsxFileName,
                lineNumber: 276,
                columnNumber: 21
              }, this))
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 269,
              columnNumber: 15
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 264,
            columnNumber: 13
          }, this)]
        }, void 0, true, {
          fileName: _jsxFileName,
          lineNumber: 262,
          columnNumber: 11
        }, this), /*#__PURE__*/_jsxDEV("div", {
          className: "flex justify-center pt-1",
          children: /*#__PURE__*/_jsxDEV(ModernButton, {
            type: "submit",
            fullWidth: true,
            size: "lg",
            variant: "landingPrimary",
            children: "Save PDF Gallery QR code"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 294,
            columnNumber: 13
          }, this)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 293,
          columnNumber: 11
        }, this)]
      }, void 0, true, {
        fileName: _jsxFileName,
        lineNumber: 222,
        columnNumber: 9
      }, this)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 205,
      columnNumber: 7
    }, this), pickerOpen && /*#__PURE__*/_jsxDEV("div", {
      className: "qr-save-portal",
      role: "dialog",
      "aria-modal": "true",
      onClick: e => {
        if (e.target === e.currentTarget) setPickerOpen(false);
      },
      children: /*#__PURE__*/_jsxDEV("div", {
        className: "qr-save-card",
        onClick: e => e.stopPropagation(),
        children: [/*#__PURE__*/_jsxDEV("button", {
          type: "button",
          className: "qr-save-close",
          onClick: () => setPickerOpen(false),
          "aria-label": "Close",
          children: /*#__PURE__*/_jsxDEV("svg", {
            width: "18",
            height: "18",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [/*#__PURE__*/_jsxDEV("line", {
              x1: "18",
              y1: "6",
              x2: "6",
              y2: "18"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 318,
              columnNumber: 17
            }, this), /*#__PURE__*/_jsxDEV("line", {
              x1: "6",
              y1: "6",
              x2: "18",
              y2: "18"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 319,
              columnNumber: 17
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 317,
            columnNumber: 15
          }, this)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 311,
          columnNumber: 13
        }, this), /*#__PURE__*/_jsxDEV("div", {
          className: "qr-save-card__body",
          children: [/*#__PURE__*/_jsxDEV("p", {
            className: "text-xs font-semibold tracking-wider text-violet-700",
            children: "MY FILES"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 323,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("h3", {
            className: "qr-save-title mt-1",
            children: "Choose PDF files"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 324,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("p", {
            className: "qr-save-subtitle",
            children: "Select one or more PDFs for the gallery."
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 325,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "mt-4 max-h-[50vh] overflow-y-auto space-y-2",
            children: filesLoading ? /*#__PURE__*/_jsxDEV("div", {
              className: "rounded-xl border border-slate-200 bg-slate-50 px-3 py-6 text-center text-sm text-slate-500",
              children: "Loading files..."
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 329,
              columnNumber: 19
            }, this) : filesError ? /*#__PURE__*/_jsxDEV("div", {
              className: "rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700",
              children: filesError
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 333,
              columnNumber: 19
            }, this) : pdfFiles.length === 0 ? /*#__PURE__*/_jsxDEV("div", {
              className: "rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-6 text-center text-sm text-slate-500",
              children: "No PDF found in My files."
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 337,
              columnNumber: 19
            }, this) : pdfFiles.map(file => {
              const checked = checkedIds.has(String(file.id));
              return /*#__PURE__*/_jsxDEV("button", {
                type: "button",
                className: `w-full text-left rounded-xl border px-3 py-2 transition ${checked ? "border-violet-400 bg-violet-50/50" : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/30"}`,
                onClick: () => toggleChecked(file.id),
                children: /*#__PURE__*/_jsxDEV("div", {
                  className: "flex items-center gap-2",
                  children: [/*#__PURE__*/_jsxDEV("input", {
                    type: "checkbox",
                    checked: checked,
                    readOnly: true,
                    className: "accent-violet-600"
                  }, void 0, false, {
                    fileName: _jsxFileName,
                    lineNumber: 355,
                    columnNumber: 27
                  }, this), /*#__PURE__*/_jsxDEV("div", {
                    className: "min-w-0",
                    children: [/*#__PURE__*/_jsxDEV("p", {
                      className: "text-sm font-medium text-slate-800 truncate",
                      children: file.original_filename || file.name || "PDF"
                    }, void 0, false, {
                      fileName: _jsxFileName,
                      lineNumber: 357,
                      columnNumber: 29
                    }, this), /*#__PURE__*/_jsxDEV("p", {
                      className: "text-[11px] text-slate-500 truncate",
                      children: file.file
                    }, void 0, false, {
                      fileName: _jsxFileName,
                      lineNumber: 360,
                      columnNumber: 29
                    }, this)]
                  }, void 0, true, {
                    fileName: _jsxFileName,
                    lineNumber: 356,
                    columnNumber: 27
                  }, this)]
                }, void 0, true, {
                  fileName: _jsxFileName,
                  lineNumber: 354,
                  columnNumber: 25
                }, this)
              }, file.id, false, {
                fileName: _jsxFileName,
                lineNumber: 344,
                columnNumber: 23
              }, this);
            })
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 327,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "qr-save-actions mt-5",
            children: [/*#__PURE__*/_jsxDEV(ModernButton, {
              type: "button",
              variant: "outline",
              size: "md",
              onClick: () => setPickerOpen(false),
              className: "flex-1 min-w-[140px]",
              children: "Close"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 370,
              columnNumber: 17
            }, this), /*#__PURE__*/_jsxDEV(ModernButton, {
              type: "button",
              variant: "outline",
              size: "md",
              onClick: () => navigate("/dashboard?section=files"),
              className: "flex-1 min-w-[140px]",
              children: "Upload in My files"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 379,
              columnNumber: 17
            }, this), /*#__PURE__*/_jsxDEV(ModernButton, {
              type: "button",
              variant: "landingPrimary",
              size: "md",
              onClick: applyPickedFiles,
              className: "flex-1 min-w-[140px]",
              children: "Use selected"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 388,
              columnNumber: 17
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 369,
            columnNumber: 15
          }, this)]
        }, void 0, true, {
          fileName: _jsxFileName,
          lineNumber: 322,
          columnNumber: 13
        }, this)]
      }, void 0, true, {
        fileName: _jsxFileName,
        lineNumber: 310,
        columnNumber: 11
      }, this)
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 302,
      columnNumber: 9
    }, this), saveOpen && /*#__PURE__*/_jsxDEV("div", {
      className: "qr-save-portal",
      role: "dialog",
      "aria-modal": "true",
      onClick: e => {
        if (e.target === e.currentTarget) setSaveOpen(false);
      },
      children: /*#__PURE__*/_jsxDEV("div", {
        className: "qr-save-card",
        onClick: e => e.stopPropagation(),
        children: [/*#__PURE__*/_jsxDEV("button", {
          type: "button",
          className: "qr-save-close",
          onClick: () => setSaveOpen(false),
          "aria-label": "Close",
          children: /*#__PURE__*/_jsxDEV("svg", {
            width: "18",
            height: "18",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [/*#__PURE__*/_jsxDEV("line", {
              x1: "18",
              y1: "6",
              x2: "6",
              y2: "18"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 420,
              columnNumber: 17
            }, this), /*#__PURE__*/_jsxDEV("line", {
              x1: "6",
              y1: "6",
              x2: "18",
              y2: "18"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 421,
              columnNumber: 17
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 419,
            columnNumber: 15
          }, this)
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 413,
          columnNumber: 13
        }, this), /*#__PURE__*/_jsxDEV("div", {
          className: "qr-save-card__body",
          children: [/*#__PURE__*/_jsxDEV("p", {
            className: "text-xs font-semibold tracking-wider text-violet-700",
            children: "SAVE PDF GALLERY QR"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 425,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("h3", {
            className: "qr-save-title mt-1",
            children: "Name your PDF Gallery QR code"
          }, void 0, false, {
            fileName: _jsxFileName,
            lineNumber: 426,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "mt-4 space-y-4",
            children: [/*#__PURE__*/_jsxDEV("div", {
              className: "space-y-1",
              children: [/*#__PURE__*/_jsxDEV("label", {
                className: "block text-xs font-medium text-slate-700",
                children: "QR code name"
              }, void 0, false, {
                fileName: _jsxFileName,
                lineNumber: 430,
                columnNumber: 19
              }, this), /*#__PURE__*/_jsxDEV("input", {
                type: "text",
                placeholder: "e.g. Product PDF collection",
                className: "qr-save-input",
                value: qrName,
                onChange: e => setQrName(e.target.value)
              }, void 0, false, {
                fileName: _jsxFileName,
                lineNumber: 433,
                columnNumber: 19
              }, this)]
            }, void 0, true, {
              fileName: _jsxFileName,
              lineNumber: 429,
              columnNumber: 17
            }, this), /*#__PURE__*/_jsxDEV("label", {
              className: "inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none",
              children: [/*#__PURE__*/_jsxDEV("input", {
                type: "checkbox",
                className: "rounded border-slate-300 text-violet-600 focus:ring-violet-400",
                checked: isDynamic,
                onChange: e => setIsDynamic(e.target.checked)
              }, void 0, false, {
                fileName: _jsxFileName,
                lineNumber: 442,
                columnNumber: 19
              }, this), /*#__PURE__*/_jsxDEV("span", {
                children: "Make this gallery QR dynamic (editable and trackable)"
              }, void 0, false, {
                fileName: _jsxFileName,
                lineNumber: 448,
                columnNumber: 19
              }, this)]
            }, void 0, true, {
              fileName: _jsxFileName,
              lineNumber: 441,
              columnNumber: 17
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 428,
            columnNumber: 15
          }, this), /*#__PURE__*/_jsxDEV("div", {
            className: "qr-save-actions mt-5",
            children: [/*#__PURE__*/_jsxDEV(ModernButton, {
              type: "button",
              variant: "outline",
              size: "md",
              onClick: () => setSaveOpen(false),
              className: "flex-1 min-w-[140px]",
              children: "Cancel"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 453,
              columnNumber: 17
            }, this), /*#__PURE__*/_jsxDEV(ModernButton, {
              type: "button",
              variant: "landingPrimary",
              size: "md",
              onClick: handleSave,
              className: "flex-1 min-w-[140px]",
              disabled: saving || !(qrName !== null && qrName !== void 0 && qrName.trim()),
              children: saving ? /*#__PURE__*/_jsxDEV(Spinner, {}, void 0, false, {
                fileName: _jsxFileName,
                lineNumber: 470,
                columnNumber: 29
              }, this) : "Save"
            }, void 0, false, {
              fileName: _jsxFileName,
              lineNumber: 462,
              columnNumber: 17
            }, this)]
          }, void 0, true, {
            fileName: _jsxFileName,
            lineNumber: 452,
            columnNumber: 15
          }, this)]
        }, void 0, true, {
          fileName: _jsxFileName,
          lineNumber: 424,
          columnNumber: 13
        }, this)]
      }, void 0, true, {
        fileName: _jsxFileName,
        lineNumber: 412,
        columnNumber: 11
      }, this)
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 404,
      columnNumber: 9
    }, this)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 204,
    columnNumber: 5
  }, this);
}

export default PdfGalleryForm;