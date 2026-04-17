import { useContext, useEffect } from "react";
import { QRContext } from "../../../../Context/QRContext";
import TemplateContext from "../../../../Context/TemplateContext";
import MainHeading from "../../../TemplateItems/MainHeading";
import SubHeading from "../../../TemplateItems/SubHeading";
import QrPreviewSvg from "../../../QRTypes/Simple/QrPreviewSvg";
import { resolveUserMediaFileUrl } from "../../../../helpers/UrlMaker";
import { TEMPLATE_ONE_THEME } from "../../../TemplateModel/PdfTemplate";

const PREVIEW_HINT = {
  organizer: "Organizer name",
  title: "Event title",
  summary: "Short summary for the card.",
  about: "Longer description and details appear here.",
  address: "Venue address",
  when: "Start and end date & time",
  maps: "Open in Google Maps",
};

function mediaSrc(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^data:/i.test(s) || /^blob:/i.test(s)) return s;
  return resolveUserMediaFileUrl(s) || s;
}

function formatEventDateTime(raw) {
  if (!raw || !String(raw).trim()) return "";
  try {
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return String(raw);
  }
}

/** API `event` object → same shape as builder `fields`. */
function mapApiEventToFields(apiEvent) {
  if (!apiEvent || typeof apiEvent !== "object") return {};
  return {
    brand_logo: mediaSrc(apiEvent.brand_logo),
    organizer: apiEvent.organizer ?? "",
    title: apiEvent.title ?? "",
    summary: apiEvent.summary ?? "",
    about: apiEvent.about ?? "",
    start_datetime: apiEvent.start_datetime ?? "",
    end_datetime: apiEvent.end_datetime ?? "",
    address: apiEvent.address ?? "",
    google_map_url: apiEvent.google_map_url ?? "",
    button_label: apiEvent.button_label ?? "",
    button_link: apiEvent.button_link ?? "",
    order: apiEvent.order ?? 0,
  };
}

const emptyTemplateState = { fields: {}, showCardBg: true };

/**
 * `items` is always a plain object (not an array).
 * - Public page (`fromPublicPage`): full API payload — data is in `items.event`.
 * - Builder preview: one Event block — copy is in `items.fields`, options on the same object.
 */
function getEventTemplateState(passedItems, fromPublicPage) {
  if (!passedItems || typeof passedItems !== "object" || Array.isArray(passedItems)) {
    return emptyTemplateState;
  }

  if (fromPublicPage) {
    const apiEvent = passedItems.event;
    if (!apiEvent || typeof apiEvent !== "object") return emptyTemplateState;
    return {
      fields: mapApiEventToFields(apiEvent),
      showCardBg: apiEvent.show_card_background !== false,
    };
  }

  const blockFields = passedItems.fields;
  if (!blockFields || typeof blockFields !== "object") return emptyTemplateState;

  return {
    fields: {
      ...blockFields,
      brand_logo: mediaSrc(blockFields.brand_logo),
    },
    showCardBg: passedItems.show_card_background !== false,
  };
}

/**
 * @param {object} items — Always an object. See `getEventTemplateState`.
 * @param {boolean} [fromPublicPage=false]
 */
function EventTemplate({
  items: passedItems,
  fromPublicPage = false,
}) {
  const { qrProps } = useContext(QRContext);
  const { setTempData, tempData } = useContext(TemplateContext);
  console.log("passedItems", passedItems);
  console.log("fromPublicPage", fromPublicPage);
  const { fields, showCardBg } = getEventTemplateState(passedItems, fromPublicPage);

  useEffect(() => {
    setTempData((prevState) => ({
      ...prevState,
      colors: { ...TEMPLATE_ONE_THEME.colors },
      card: {
        ...prevState.card,
        ...TEMPLATE_ONE_THEME.card,
      },
    }));
  }, [setTempData]);

  const titleRaw = String(fields.title || "").trim();
  const titleDisplay = titleRaw || PREVIEW_HINT.title;
  const logoSrc = mediaSrc(fields.brand_logo);
  const qrData = String(qrProps?.data || "").trim();

  const startFmt = formatEventDateTime(fields.start_datetime);
  const endFmt = formatEventDateTime(fields.end_datetime);
  let whenLine = PREVIEW_HINT.when;
  if (startFmt && endFmt) whenLine = `${startFmt} — ${endFmt}`;
  else if (startFmt) whenLine = startFmt;
  else if (endFmt) whenLine = endFmt;

  const mapsUrl = String(fields.google_map_url || "").trim();
  const btnLabel = String(fields.button_label || "").trim() || "Register";
  const btnHref = String(fields.button_link || "").trim();

  return (
    <div
      className={`relative w-full min-h-0 max-w-full overflow-x-hidden ${tempData.fonts.className} ${tempData.fonts.size}`}
      style={{ backgroundColor: tempData.colors.primaryColor }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white/10 blur-2xl translate-x-[-20%] translate-y-[-20%]" />
        <div className="absolute bottom-0 right-0 w-44 h-44 rounded-full bg-sky-300/20 blur-2xl translate-x-[20%] translate-y-[20%]" />
      </div>

      <div className="relative px-5 py-6 md:px-6 md:py-8">
        <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-5 md:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)] min-w-0">
          <div className="flex flex-col items-center text-center min-w-0 w-full">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt=""
                className="h-12 w-auto max-w-[220px] object-contain mb-3 drop-shadow-sm"
              />
            ) : null}

            <p
              className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-2 ${tempData.fonts.className}`}
              style={{ color: tempData.colors.secondaryProfileTextColor }}
            >
              Event
            </p>

            {String(fields.organizer || "").trim() ? (
              <p
                className={`text-xs font-medium mb-1 ${tempData.fonts.className}`}
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                {String(fields.organizer).trim()}
              </p>
            ) : (
              <p
                className={`text-xs font-medium mb-1 italic opacity-75 ${tempData.fonts.className}`}
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                {PREVIEW_HINT.organizer}
              </p>
            )}

            <MainHeading
              fontName={tempData.fonts.className}
              size={tempData.fonts.size}
              text={titleDisplay}
              color={
                titleRaw
                  ? tempData.colors.primaryProfileTextColor
                  : tempData.colors.secondaryProfileTextColor
              }
            />

            <div className="mt-3 w-full">
              {String(fields.summary || "").trim() ? (
                <SubHeading
                  fontName={tempData.fonts.className}
                  size={tempData.fonts.size}
                  text={String(fields.summary).trim()}
                  color={tempData.colors.primaryProfileTextColor}
                />
              ) : (
                <SubHeading
                  fontName={tempData.fonts.className}
                  size={tempData.fonts.size}
                  text={PREVIEW_HINT.summary}
                  color={tempData.colors.secondaryProfileTextColor}
                />
              )}
            </div>

            <div
              className="w-full mt-4 text-left rounded-xl overflow-hidden border border-white/15 min-w-0"
              style={{
                backgroundColor: showCardBg ? tempData.card.primaryColor : "transparent",
                borderRadius: showCardBg ? `${tempData.card.borderRange}px` : undefined,
              }}
            >
              <div className="p-4 space-y-3">
                {String(fields.about || "").trim() ? (
                  <p
                    className={`text-sm leading-relaxed ${tempData.fonts.className}`}
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {String(fields.about).trim()}
                  </p>
                ) : (
                  <p
                    className={`text-sm italic opacity-75 leading-relaxed ${tempData.fonts.className}`}
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {PREVIEW_HINT.about}
                  </p>
                )}

                <div>
                  <p
                    className="text-[10px] font-semibold tracking-wider uppercase opacity-80"
                    style={{ color: tempData.colors.secondaryTextColor }}
                  >
                    Date & Time
                  </p>
                  <p
                    className={`text-sm ${tempData.fonts.className}`}
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {whenLine}
                  </p>
                </div>

                <div>
                  <p
                    className="text-[10px] font-semibold tracking-wider uppercase opacity-80"
                    style={{ color: tempData.colors.secondaryTextColor }}
                  >
                    Venue
                  </p>
                  <p
                    className={`text-sm ${tempData.fonts.className} ${
                      String(fields.address || "").trim() ? "" : "italic opacity-75"
                    }`}
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {String(fields.address || "").trim() || PREVIEW_HINT.address}
                  </p>
                  {mapsUrl ? (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex mt-1.5 text-xs font-semibold text-violet-700 hover:text-violet-900 underline"
                    >
                      {PREVIEW_HINT.maps}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            {btnHref ? (
              <a
                href={btnHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-violet-700 transition-colors"
              >
                {btnLabel}
              </a>
            ) : (
              <div
                className="mt-5 w-full max-w-xs rounded-xl border border-dashed border-white/35 px-4 py-3 text-center text-xs"
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                Add a button link in the form to show your registration CTA here.
              </div>
            )}

            {qrData ? (
              <div className="mt-4 w-full flex flex-col items-center gap-2 rounded-xl bg-white/95 p-3 border border-white/30">
                <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  Scan to open
                </p>
                <QrPreviewSvg
                  size={112}
                  qrProps={qrProps}
                  frameSvgUrl={qrProps?.frameSvgUrl || ""}
                  frameLayout={{
                    frameQrInsetRatio: qrProps?.frameQrInsetRatio,
                    frameQrOffsetX: qrProps?.frameQrOffsetX,
                    frameQrOffsetY: qrProps?.frameQrOffsetY,
                    frameQrScale: qrProps?.frameQrScale,
                  }}
                />
              </div>
            ) : (
              <div
                className="mt-4 w-full rounded-xl border border-dashed border-white/35 px-4 py-6 text-center text-xs"
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                QR code appears after the destination link is set.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventTemplate;
