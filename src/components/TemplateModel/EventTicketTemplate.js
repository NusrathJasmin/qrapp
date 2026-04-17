import { useContext, useEffect } from "react";
import { FormContext } from "../../Context/DataContext";
import { QRContext } from "../../Context/QRContext";
import TemplateContext from "../../Context/TemplateContext";
import SubHeading from "../TemplateItems/SubHeading";
import MainHeading from "../TemplateItems/MainHeading";
import QrPreviewSvg from "../QRTypes/Simple/QrPreviewSvg";
import { resolveUserMediaFileUrl } from "../../helpers/UrlMaker";
import { TEMPLATE_ONE_THEME } from "./PdfTemplate";

const PREVIEW_HINT = {
  customer: "Guest / attendee name",
  description: "Brief event summary appears here.",
  venue: "Venue or address",
  when: "Start and end date & time",
};

function ticketPhotoSrc(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^data:/i.test(s) || /^blob:/i.test(s)) return s;
  return resolveUserMediaFileUrl(s) || s;
}

function formatTicketDateTime(raw) {
  if (!raw || !String(raw).trim()) return "";
  try {
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return String(raw);
  }
}

function EventTicketTemplate({
  items: passedItems,
  /** When true (default), show dashed “Event image” area in builder/home preview. Public `/pages/:id` passes false. */
  showEventImagePlaceholder = true,
}) {
  console.log("passedItems", passedItems);
  const { items } = useContext(FormContext);
  const { qrProps } = useContext(QRContext);
  const resolvedItems = passedItems || items;
  const { setTempData, tempData } = useContext(TemplateContext);

  const ticket = resolvedItems.find((item) => item.name === "Event Ticket");
  const fields = ticket?.fields || {};
  const showCardBg = ticket?.show_card_background !== false;
  console.log("ticket", ticket);
  console.log("fields", fields);

  useEffect(() => {
    setTempData((prevState) => ({
      ...prevState,
      colors: { ...TEMPLATE_ONE_THEME.colors },
      card: {
        ...prevState.card,
        ...TEMPLATE_ONE_THEME.card,
      },
    }));
  }, []);

  const eventTitleRaw = String(fields.event_name || "").trim();
  const eventTitleDisplay = eventTitleRaw || "Add event name";
  const photoSrc = ticketPhotoSrc(fields.event_photo);
  const rawLogo =
    fields.brand_logo || fields.logo_photo || fields.logo_photo_link || "";
  const logoSrc = ticketPhotoSrc(rawLogo);
  const showLogo =
    fields.show_logo_on_ticket === false
      ? false
      : Boolean(String(logoSrc || "").trim());
  const showQr = fields.show_qr_on_ticket !== false;
  const qrData = String(qrProps?.data || "").trim();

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
            {showLogo && logoSrc ? (
              <img
                src={logoSrc}
                alt=""
                className="h-12 w-auto max-w-[220px] object-contain mb-3 drop-shadow-sm"
              />
            ) : showEventImagePlaceholder && showLogo && !logoSrc ? (
              <div
                className="w-full max-w-[220px] min-h-[56px] flex flex-col items-center justify-center gap-0.5 px-3 py-3 mb-3 rounded-xl border border-dashed border-white/30 bg-white/5"
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                <span className="text-[10px] font-semibold tracking-wide uppercase opacity-90">
                  Brand logo
                </span>
                <span className="text-[10px] opacity-75 text-center max-w-[200px] leading-snug">
                  Upload a logo image.
                </span>
              </div>
            ) : null}
            <p
              className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-2 ${tempData.fonts.className}`}
              style={{ color: tempData.colors.secondaryProfileTextColor }}
            >
              Event ticket
            </p>

            <MainHeading
              fontName={tempData.fonts.className}
              size={tempData.fonts.size}
              text={eventTitleDisplay}
              color={
                eventTitleRaw
                  ? tempData.colors.primaryProfileTextColor
                  : tempData.colors.secondaryProfileTextColor
              }
            />

            {String(fields.customer_name || "").trim() ? (
              <p
                className={`text-sm mt-1 ${tempData.fonts.className} ${tempData.fonts.size}`}
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                {String(fields.customer_name || "").trim()}
              </p>
            ) : (
              <p
                className={`text-sm mt-1 italic opacity-75 ${tempData.fonts.className} ${tempData.fonts.size}`}
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                {PREVIEW_HINT.customer}
              </p>
            )}

            <div className="mt-3 w-full">
              {String(fields.description || "").trim() ? (
                <SubHeading
                  fontName={tempData.fonts.className}
                  size={tempData.fonts.size}
                  text={String(fields.description).trim()}
                  color={tempData.colors.primaryProfileTextColor}
                />
              ) : (
                <SubHeading
                  fontName={tempData.fonts.className}
                  size={tempData.fonts.size}
                  text={PREVIEW_HINT.description}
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
              {photoSrc ? (
                <img
                  src={photoSrc}
                  alt=""
                  className="w-full max-h-72 object-cover block"
                />
              ) : showEventImagePlaceholder ? (
                <div
                  className="w-full min-h-[120px] flex flex-col items-center justify-center gap-1 px-4 py-8 border-b border-white/10 bg-white/5"
                  style={{ color: tempData.colors.secondaryProfileTextColor }}
                >
                  <span className="text-[11px] font-semibold tracking-wide uppercase opacity-90">
                    Event image
                  </span>
                  <span className="text-xs opacity-75 text-center max-w-[220px]">
                    Add a photo URL or choose from My files — it appears here on the ticket.
                  </span>
                </div>
              ) : null}
              <div className="p-4 space-y-2">
                <div>
                  <p
                    className="text-[10px] font-semibold tracking-wider uppercase opacity-80"
                    style={{ color: tempData.colors.secondaryTextColor }}
                  >
                    Venue
                  </p>
                  <p
                    className={`text-sm ${tempData.fonts.className} ${
                      String(fields.venue || "").trim() ? "" : "italic opacity-75"
                    }`}
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {String(fields.venue || "").trim() || PREVIEW_HINT.venue}
                  </p>
                </div>
                <div>
                  <p
                    className="text-[10px] font-semibold tracking-wider uppercase opacity-80"
                    style={{ color: tempData.colors.secondaryTextColor }}
                  >
                    Date & Time
                  </p>
                  <p
                    className={`text-xs ${tempData.fonts.className} ${
                      fields.start_time || fields.end_time ? "" : "italic opacity-75"
                    }`}
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {(() => {
                      const a = formatTicketDateTime(fields.start_time);
                      const b = formatTicketDateTime(fields.end_time);
                      if (a && b) return `${a} — ${b}`;
                      if (a) return a;
                      if (b) return b;
                      return PREVIEW_HINT.when;
                    })()}
                  </p>
                </div>
              </div>
            </div>

            {showQr && qrData ? (
              <div className="mt-4 w-full flex flex-col items-center gap-2 rounded-xl bg-white/95 p-3 border border-white/30">
                <p
                  className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase"
                >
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
            ) : showQr ? (
              <div
                className="mt-4 w-full rounded-xl border border-dashed border-white/35 px-4 py-6 text-center text-xs"
                style={{ color: tempData.colors.secondaryProfileTextColor }}
              >
                QR on ticket — destination link will appear here after save.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventTicketTemplate;
