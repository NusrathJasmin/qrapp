import React, { useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import AuthContext from "../../Context/AuthContext";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import { authAxios, authAxiosFileUpload } from "../../axiosInstance";
import { baseURL } from "../../helpers/baseURL";
import deleteIcon from "../../assets/images/svg/QR/delete.svg";

// const formatSize = (bytes) => {
//   if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
//   const units = ["B", "KB", "MB", "GB"];
//   let i = 0;
//   let size = bytes;
//   while (size >= 1024 && i < units.length - 1) {
//     size /= 1024;
//     i += 1;
//   }
//   return `${size.toFixed(size >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
// };

function resolveMediaUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^data:/i.test(s)) return s;
  if (/^https?:\/\//i.test(s)) return s;
  try {
    const tenant = Cookies.get("tenant");
    if (tenant) {
      const cleanPath = s.replace(/^\/+/, "");
      const tenantBase = `${String(baseURL || "").replace(/\/+$/, "")}/media/media/${tenant}/`;
      const u = new URL(cleanPath, tenantBase);
      if (/^https?:$/.test(u.protocol)) return u.toString();
    }
    const fallbackBase = `${String(baseURL || "").replace(/\/+$/, "")}/`;
    const u = new URL(s, fallbackBase);
    if (!/^https?:$/.test(u.protocol)) return "";
    return u.toString();
  } catch {
    return "";
  }
}

function resolveImageUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  return resolveMediaUrl(s);
}

function previewKindFromMeta(filename, mimeType) {
  const mime = String(mimeType || "").toLowerCase();
  if (mime.startsWith("image/")) return "image";
  if (mime === "application/pdf") return "pdf";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";

  const ext = (filename || "").split(".").pop()?.toLowerCase() || "";
  if (["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp", "avif"].includes(ext)) return "image";
  if (ext === "pdf") return "pdf";
  if (["mp4", "webm", "ogg"].includes(ext)) return "video";
  if (["mp3", "wav", "aac", "m4a", "flac", "opus"].includes(ext)) return "audio";
  return "other";
}

function FilePreview({ url, name, mimeType }) {
  const kind = previewKindFromMeta(name, mimeType);
  const src = kind === "image" ? resolveImageUrl(url) : resolveMediaUrl(url);

  if (!src) {
    return (
      <div className="flex h-full min-h-[78px] w-full flex-col items-center justify-center gap-1 px-2 text-center text-[11px] text-slate-500">
        <svg className="h-7 w-7 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>No preview</span>
      </div>
    );
  }

  if (kind === "image") {
    return (
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }

  if (kind === "pdf") {
    return (
      <iframe
        title={`Preview ${name}`}
        src={src}
        className="h-[88px] w-full border-0 bg-white"
      />
    );
  }

  if (kind === "video") {
    return (
      <video
        controls
        className="max-h-[88px] w-full object-contain"
        preload="metadata"
      >
        <source src={src} />
      </video>
    );
  }

  if (kind === "audio") {
    return (
      <div className="flex w-full flex-col items-center justify-center gap-2 px-2 py-2">
        <audio controls className="w-full max-w-[220px]" preload="metadata">
          <source src={src} />
        </audio>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[78px] w-full flex-col items-center justify-center gap-1 px-2 text-center">
      <svg
        className="h-8 w-8 text-slate-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      <p className="text-[11px] text-slate-500">Preview not available for this type.</p>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] font-medium text-violet-600 hover:text-violet-700 underline"
      >
        Open file
      </a>
    </div>
  );
}

function MyFiles({ embedded = false }) {
  const { userData } = useContext(AuthContext);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const normalizeApiFile = (item, idx) => {
    const name =
      item?.original_filename ||
      item?.name ||
      item?.file_name ||
      item?.filename ||
      `File ${idx + 1}`;
    const url = item?.file || item?.url || item?.media || item?.file_url || "";
    const size = Number(item?.size || item?.file_size || 0);
    const uploadedAt = item?.created_at || item?.uploaded_at || new Date().toISOString();
    const id = item?.id ?? item?.uuid ?? item?.pk ?? item?.media_id;
    const mimeType = item?.mime_type || item?.content_type || "";
    return {
      id: id != null ? String(id) : `idx-${idx}-${name}`,
      name,
      url,
      size,
      uploadedAt,
      mimeType,
    };
  };

  const fetchFiles = async () => {
    setLoading(true);
    setError("");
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
      setFiles(list.map(normalizeApiFile));
    } catch {
      setError("Unable to load files right now.");
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (event) => {
    const selected = Array.from(event.target.files || []);
    if (!selected.length) return;
    setSaving(true);
    setError("");
    try {
      for (const file of selected) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("media", file);
        await authAxiosFileUpload.post("/api/qrcode_contact_app/user_media", formData);
      }
      await fetchFiles();
      event.target.value = "";
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (!userData) return;
    fetchFiles();
  }, [userData]);

  const handleDelete = async (file) => {
    const result = await Swal.fire({
      title: "Delete file?",
      text: `Delete "${file.name}"? This cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      reverseButtons: true,
    });
    if (!result.isConfirmed) return;

    setDeletingId(file.id);
    setError("");
    try {
      await authAxios.delete(`/api/qrcode_contact_app/user_media/${encodeURIComponent(file.id)}`);
      await fetchFiles();
    } catch {
      setError("Could not delete this file. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const body = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-violet-700">
            {saving ? "Uploading..." : "Upload files"}
            <input
              type="file"
              multiple
              className="sr-only"
              onChange={handleUpload}
              disabled={saving}
            />
          </label>
          <span className="text-xs text-slate-500">
            {files.length} file{files.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>
      {error ? (
        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="mt-4">
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            Loading files...
          </div>
        ) : files.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            No files uploaded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {files.map((file) => (
            <div
              key={file.id}
              className="h-full rounded-2xl border border-slate-200/80 bg-[#f6f7fb] shadow-sm p-3 md:p-3.5 flex flex-col"
            >
              <div className="min-h-[105px] flex items-center justify-center">
                <div className="w-full max-w-[108px] mx-auto aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white">
                <FilePreview url={file.url} name={file.name} mimeType={file.mimeType} />
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-200/80 flex flex-col items-center justify-center gap-1.5 text-center">
                <p className="w-full truncate text-xs font-medium text-slate-800">{file.name}</p>
                <button
                  type="button"
                  onClick={() => handleDelete(file)}
                  disabled={deletingId === file.id}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-700 hover:bg-rose-50 disabled:opacity-60 shadow-sm"
                  aria-label={`Delete ${file.name}`}
                  title="Delete file"
                >
                  {deletingId === file.id ? (
                    <span className="text-[10px]">...</span>
                  ) : (
                    <img src={deleteIcon} className="w-5" alt="" aria-hidden />
                  )}
                </button>
              </div>
            </div>
          ))}
          </div>
        )}
      </div>
    </>
  );

  if (embedded) {
    return (
      <div className="w-full h-full min-h-0 flex flex-col p-5 md:p-6">
        <div className="mb-4 shrink-0">
          <h3 className="text-base md:text-lg font-semibold text-slate-900">My files</h3>
          <p className="text-[11px] md:text-xs text-slate-500 mt-1">
            Upload and manage files saved for your account.
          </p>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto">{body}</div>
      </div>
    );
  }

  return (
    <div className="qr-app flex flex-col h-screen w-screen bg-[#f3f2fb] overflow-hidden">
      <DashBoardHeader />
      <div className="flex-1 min-h-0 overflow-hidden px-4 md:px-6 py-4 md:py-6">
        <div className="max-w-screen-2xl mx-auto w-full h-full flex flex-col min-h-0">
          <section className="w-full h-full flex flex-col min-h-0 overflow-hidden">
            <div className="flex-1 flex flex-col min-h-0 bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
              <div className="shrink-0 px-4 md:px-6 pt-4 md:pt-6">
                <p className="text-xs font-semibold tracking-wider text-violet-700">FILES</p>
                <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight mt-1">
                  My files
                </h2>
                <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                  Upload and manage files saved for your account.
                </p>
              </div>

              <div className="flex-1 min-h-0 px-4 md:px-6 pb-4 md:pb-6 mt-4">
                <div className="w-full h-full flex flex-col overflow-y-auto rounded-2xl bg-white border border-slate-200/70 shadow-md p-5 md:p-6">
                  {body}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default MyFiles;
