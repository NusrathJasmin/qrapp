import { eventTicketDateToApi, normalizeEventPhotoForApi } from "./buildEventTicketPayload";

/** `event` object for create/update API (Event QR type). */
export function buildEventApiPayload(eventState) {
  const e = eventState || {};
  const logo = normalizeEventPhotoForApi(e.brand_logo);
  return {
    enable_component: e.enable_component !== false,
    show_card_background: e.show_card_background !== false,
    order: Number(e.order) || 0,
    brand_logo: logo || null,
    organizer: String(e.organizer ?? "").trim(),
    title: String(e.title ?? "").trim(),
    summary: String(e.summary ?? "").trim(),
    about: String(e.about ?? "").trim(),
    button_label: String(e.button_label ?? "").trim(),
    button_link: String(e.button_link ?? "").trim(),
    start_datetime: eventTicketDateToApi(e.start_datetime),
    end_datetime: eventTicketDateToApi(e.end_datetime),
    address: String(e.address ?? "").trim(),
    google_map_url: String(e.google_map_url ?? "").trim(),
  };
}
