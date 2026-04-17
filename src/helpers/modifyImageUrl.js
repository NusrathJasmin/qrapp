import convertToBase64 from "./ImageInBase64";
import Cookies from "js-cookie";

export const modifyImageURL = async (url) => {
  try {
    const raw = String(url || "").trim();
    if (!raw) return null;

    // Already usable image sources: keep as-is.
    if (
      /^blob:/i.test(raw) ||
      /^data:/i.test(raw) ||
      /^https?:\/\//i.test(raw)
    ) {
      return raw;
    }

    const tenant = Cookies.get("tenant") || "abaci_edur";
    const firstMedia = raw.indexOf("media");
    const secondMediaIndex =
      firstMedia >= 0 ? raw.indexOf("media", firstMedia + 1) : -1;

    // If the expected media path structure is missing, try original path directly.
    if (secondMediaIndex < 0) {
      return await convertToBase64(raw);
    }

    const insertAt = secondMediaIndex + "media".length;
    const newUrl = raw.slice(0, insertAt) + "/" + tenant + raw.slice(insertAt);
    return await convertToBase64(newUrl);
  } catch (error) {
    console.error("Failed to modify logo URL:", error.message);
    return null;
  }
};