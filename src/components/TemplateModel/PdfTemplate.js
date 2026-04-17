import { useContext, useEffect, useMemo, useState } from "react";
import { FormContext } from "../../Context/DataContext";
import { QRContext } from "../../Context/QRContext";
import TemplateContext from "../../Context/TemplateContext";
import HeadImg from "../../assets/images/Templates/temp-one-head-img.jpg";
import convertToBase64 from "../../helpers/ImageInBase64";
import tempLogo from "../../assets/images/Templates/twitr.png";
import pdfIcon from "../../assets/images/Templates/pdf.png";
import nextIcon from "../../assets/images/svg/next-28.svg";
import SubHeading from "../TemplateItems/SubHeading";
import MainHeading from "../TemplateItems/MainHeading";
import { resolveUserMediaFileUrl } from "../../helpers/UrlMaker";
import { modifyImageURL } from "../../helpers/modifyImageUrl";

/** Matches `TemplateOne.js` non-result defaults (template id "01"). */
export const TEMPLATE_ONE_THEME = {
  colors: {
    primaryColor: "#0f172a",
    secondaryColor: "#e2e8f0",
    primaryProfileTextColor: "#f8fafc",
    secondaryProfileTextColor: "#cbd5e1",
    primaryTextColor: "#0f172a",
    secondaryTextColor: "#334155",
  },
  card: {
    primaryColor: "#ffffff",
    secondaryColor: "#e2e8f0",
    borderRange: "10",
  },
};

export function normalizeResultPage(page) {
  return String(page || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/** Layout is chosen from `page` only so a Digital Business Card is never treated as PDF Gallery just because `pdf_gallery` is present. */
export function isPdfGalleryPage(pageNorm) {
  return (
    pageNorm === "pdf gallery" ||
    (pageNorm.includes("pdf") && pageNorm.includes("gallery"))
  );
}

/** Public result layout: Event Ticket uses `EventTicketTemplate`, not DBC or PDF gallery. */
export function isEventTicketPage(pageNorm) {
  const p = String(pageNorm || "").trim().toLowerCase();
  return p === "event ticket" || (p.includes("event") && p.includes("ticket"));
}

export function pickPdfGallerySource(pg) {
  if (!pg) return [];
  if (Array.isArray(pg.pdf_items) && pg.pdf_items.length > 0) {
    return pg.pdf_items;
  }
  if (Array.isArray(pg.items) && pg.items.length > 0) {
    return pg.items;
  }
  return [];
}

export function mapPdfGalleryRowForPreview(row) {
  const media =
    row?.source_media_asset && typeof row.source_media_asset === "object"
      ? row.source_media_asset
      : null;
  const base = media || {};
  const filePath = base.file || row?.pdf_file || row?.file || "";
  const pdfUrl = row?.pdf_url || row?.pdfLink || base.url || "";
  return {
    id: base.id ?? row?.id,
    file: filePath || undefined,
    url: pdfUrl || undefined,
    original_filename:
      base.original_filename || row?.original_filename || row?.title,
    created_at: base.created_at || row?.created_at,
    subtitle: row?.subtitle,
    galleryTitle: row?.title ?? row?.pdfTitle,
    gallerySubtitle: row?.subtitle ?? row?.subTitle,
  };
}

export function derivePdfGalleryViewState(data) {
  const pageNorm = normalizeResultPage(data?.page);
  const isPg = isPdfGalleryPage(pageNorm);
  if (!isPg) {
    return {
      isPdfGallery: false,
      pdfGalleryTitle: "",
      pdfGalleryDescription: "",
      pdfGalleryRows: [],
    };
  }
  const src = pickPdfGallerySource(data?.pdf_gallery);
  return {
    isPdfGallery: true,
    pdfGalleryTitle: data?.pdf_gallery?.title ?? "",
    pdfGalleryDescription: data?.pdf_gallery?.description ?? "",
    pdfGalleryRows: src.map(mapPdfGalleryRowForPreview),
  };
}

/** Apply PDF Gallery heading, description, and file rows from public API payload into QRContext. */
export function applyPdfGalleryListToContext(data, setters) {
  const {
    setPdfGalleryTitle,
    setPdfGalleryDescription,
    setPdfGallerySelectedFiles,
  } = setters || {};
  const v = derivePdfGalleryViewState(data);
  if (!v.isPdfGallery) {
    return { isPdfGallery: false };
  }
  setPdfGalleryTitle?.(v.pdfGalleryTitle);
  setPdfGalleryDescription?.(v.pdfGalleryDescription);
  setPdfGallerySelectedFiles?.(v.pdfGalleryRows);
  return { isPdfGallery: true };
}

/** HTTP(S) / data / blob URL strings — do not run through modifyImageURL. */
function isDirectImageSrc(raw) {
  const s = String(raw || "").trim();
  if (!s) return false;
  return (
    /^data:/i.test(s) ||
    /^blob:/i.test(s) ||
    /^https?:\/\//i.test(s)
  );
}

/** Resolve logo from style and pdf_gallery (public result / preview parity). */
export async function resolveQrLogoForPublicPage(qrData, updateQRProps) {
  const resolveLogoForDisplay = async (raw) => {
    const s = String(raw || "").trim();
    if (!s) return "";
    if (isDirectImageSrc(s)) return s;
    const converted = await modifyImageURL(s);
    return converted || s;
  };
  let displayLogo = "";
  if (qrData?.style?.logo) {
    displayLogo = await resolveLogoForDisplay(qrData.style.logo);
  }
  if (!displayLogo && qrData?.pdf_gallery?.logo) {
    displayLogo = await resolveLogoForDisplay(qrData.pdf_gallery.logo);
  }
  updateQRProps("logo", displayLogo);
  const pgGallery = qrData?.pdf_gallery;
  if (
    pgGallery &&
    Object.prototype.hasOwnProperty.call(pgGallery, "logoEnabled")
  ) {
    updateQRProps("logoEnabled", pgGallery.logoEnabled !== false);
  } else if (
    pgGallery &&
    Object.prototype.hasOwnProperty.call(pgGallery, "logo_enabled")
  ) {
    updateQRProps("logoEnabled", pgGallery.logo_enabled !== false);
  }
}

/** user_media shape: { id, file, original_filename, mime_type, created_at, user, ... } */
function resolvePdfOpenUrl(file) {
  return resolveUserMediaFileUrl(file?.file || file?.url || "");
}

function subtitleForPdfRow(file) {
  const explicit = String(file?.subtitle || "").trim();
  if (explicit) return explicit;
  const iso = file?.created_at;
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString(undefined, { dateStyle: "medium" });
  } catch {
    return "";
  }
}

function PdfTemplate({ items: passedItems }) {
  const { items, updateImage } = useContext(FormContext);
  const {
    pdfGalleryTitle,
    pdfGalleryDescription,
    pdfGallerySelectedFiles,
    qrProps,
  } = useContext(QRContext);
  const resolvedItems = passedItems || items;
  const { setTempData, tempData } = useContext(TemplateContext);
  const profileItem = resolvedItems.find((item) => item.name === "Profile");
  let profileData = {};
  let images = {};
  let profileConnectData = [];
  if (profileItem && profileItem.fields) {
    ({ profileData, images, profileConnectData } = profileItem.fields);
  }
  const handleImageChange = async (e) => {
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  useEffect(() => {
    setTempData((prevState) => ({
      ...prevState,
      colors: { ...TEMPLATE_ONE_THEME.colors },
      card: {
        ...prevState.card,
        ...TEMPLATE_ONE_THEME.card,
      },
    }));
    if (images.profileImage === "") {
      handleImageChange();
    }
  }, []);
  const handleLogoChange = async (e) => {
    const convertedfile = await convertToBase64(tempLogo);
    updateImage("logoImage", convertedfile);
  };
  useEffect(() => {
    if (images.logoImage === "") {
      handleLogoChange();
    }
  }, []);

  const primaryLogo = useMemo(() => {
    const q = qrProps?.logo;
    if (q != null && q !== "") return q;
    return images?.logoImage;
  }, [qrProps?.logo, images?.logoImage]);

  const [blobLogoUrl, setBlobLogoUrl] = useState("");

  useEffect(() => {
    if (primaryLogo instanceof Blob || primaryLogo instanceof File) {
      const u = URL.createObjectURL(primaryLogo);
      setBlobLogoUrl(u);
      return () => {
        URL.revokeObjectURL(u);
        setBlobLogoUrl("");
      };
    }
    setBlobLogoUrl("");
  }, [primaryLogo]);

  const templateLogoSrc =
    (primaryLogo instanceof Blob || primaryLogo instanceof File
      ? blobLogoUrl
      : String(primaryLogo || "").trim()) ||
    tempLogo;
  const shouldShowTemplateLogo = qrProps?.logoEnabled !== false;

  return (
    <>
        <div
          className={`relative flex-1 w-full overflow-hidden ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ backgroundColor: tempData.colors.primaryColor }}
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-12 -left-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-16 -right-10 w-56 h-56 rounded-full bg-sky-300/20 blur-2xl" />
          </div>

          <div className="relative px-5 py-6 md:px-6 md:py-8">
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-5 md:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
              <div className="flex flex-col items-center text-center">
             

             
                  {shouldShowTemplateLogo ? (
                    <div className="mb-3 rounded-xl bg-white/90 p-1.5 shadow-sm">
                      <img
                        src={templateLogoSrc}
                        className="object-contain w-11 h-11 rounded-lg"
                        alt="Logo"
                      />
                    </div>
                  ) : null}
                

                <MainHeading
                  fontName={tempData.fonts.className}
                  size={tempData.fonts.size}
                  text={
                    pdfGalleryTitle?.trim() !== ""
                      ? pdfGalleryTitle.trim()
                      : ""
                  }
                  color={tempData.colors.primaryProfileTextColor}
                />
                {pdfGalleryDescription?.trim() ? (
                  <SubHeading
                    fontName={tempData.fonts.className}
                    size={tempData.fonts.size}
                    text={pdfGalleryDescription.trim()}
                    color={tempData.colors.primaryProfileTextColor}
                  />
                ) : null}

                {Array.isArray(pdfGallerySelectedFiles) &&
                  pdfGallerySelectedFiles.length > 0 && (
                    <div className="w-full mt-4 text-left">
                      {pdfGallerySelectedFiles.map((file, index) => {
                        const href = resolvePdfOpenUrl(file);
                        const title =
                          file?.galleryTitle?.trim() ||
                          file?.original_filename ||
                          file?.name ||
                          "PDF";
                        const subtitle =
                          file?.gallerySubtitle?.trim() ||
                          subtitleForPdfRow(file);
                        return (
                          <div key={file?.id ?? index} className="w-full">
                            <div className="w-full h-px bg-white/20" />
                            <button
                              type="button"
                              className="w-full justify-between p-3 flex items-stretch gap-2 bg-transparent border-0 cursor-pointer text-left rounded-lg hover:bg-white/5 transition-colors"
                              onClick={() => href && window.open(href, "_blank", "noopener,noreferrer")}
                              disabled={!href}
                            >
                              <div
                                className="flex items-center min-w-0 flex-1"
                                style={{ maxWidth: "100%" }}
                              >
                                <img
                                  src={pdfIcon}
                                  className="w-14 h-auto shrink-0"
                                  alt=""
                                />
                                <div
                                  className="min-w-0 pl-2"
                                  style={{ maxWidth: "100%" }}
                                >
                                  <p
                                    className={`text-base font-medium leading-tight truncate ${tempData.fonts.className} ${tempData.fonts.size}`}
                                    style={{
                                      color: tempData.colors.primaryProfileTextColor,
                                    }}
                                  >
                                    {title}
                                  </p>
                                  {subtitle ? (
                                    <p
                                      className={`text-sm mt-0.5 truncate ${tempData.fonts.className} ${tempData.fonts.size}`}
                                      style={{
                                        color:
                                          tempData.colors.secondaryProfileTextColor,
                                      }}
                                    >
                                      {subtitle}
                                    </p>
                                  ) : null}
                                </div>
                              </div>
                              <img
                                src={nextIcon}
                                className="w-6 h-6 shrink-0 self-center opacity-90"
                                alt=""
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

               
              </div>
            </div>
          </div>
        </div>
      
    </>
  );
}
export default PdfTemplate;
