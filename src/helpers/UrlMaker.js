import { baseURL } from "./baseURL";
import Cookies from "js-cookie"; // Moved up

const urlMaker = (image, type) => {
  let fileName;
  let tenant = Cookies.get("tenant");
  // Generate URL based on type
  switch (type) {
    default:
      [, fileName] = image.split(`${type}/`);
      return `${baseURL}/media/media/${tenant}/${type}/${fileName}`;
  }
};

/**
 * Absolute URL for `user_media` rows: `file` is a relative path, e.g.
 * `UserMediaAsset/pdfs/a3b22ee744614787aa5c5fedcba2389d.pdf`
 * (same resolution as My files / dashboard previews).
 */
export function resolveUserMediaFileUrl(rawPath) {
  const s = String(rawPath || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^data:/i.test(s)) return s;
  const tenant = Cookies.get("tenant");
  const root = String(baseURL || "").replace(/\/+$/, "");
  if (tenant) {
    try {
      const tenantBase = `${root}/media/media/${tenant}/`;
      const u = new URL(s.replace(/^\/+/, ""), tenantBase);
      if (/^https?:$/.test(u.protocol)) return u.toString();
    } catch {
      /* fall through */
    }
  }
  try {
    const u = new URL(s.replace(/^\/+/, ""), `${root}/`);
    return /^https?:$/.test(u.protocol) ? u.toString() : "";
  } catch {
    return "";
  }
}

export default urlMaker;
