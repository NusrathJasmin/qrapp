/** `datetime-local` or ISO string → API ISO (e.g. …Z). */
export function eventTicketDateToApi(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  const d = new Date(s);
  if (!Number.isNaN(d.getTime())) return d.toISOString();
  return s;
}

/** Strip `data:image/...;base64,` for raw base64 in API. */
export function normalizeEventPhotoForApi(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  const m = /^data:image\/[^;]+;base64,(.+)$/i.exec(s);
  if (m) return m[1];
  return s;
}

/**
 * `ticket` object for create/update API.
 * Event image: pre-upload (My files) → send **user_media id** as `event_photo` (no `source_media_asset`).
 * Otherwise → `event_photo` is URL or raw base64 (normalized).
 * Brand logo: **direct** value only as `brand_logo` (no `brand_logo_source_media_asset`).
 */
export function buildEventTicketApiPayload(eventTicketHome) {
  const home = eventTicketHome || {};
  const f = home.fields || {};
  const sourceMedia = f.source_media_asset;
  const hasAsset =
    sourceMedia !== null &&
    sourceMedia !== undefined &&
    String(sourceMedia).trim() !== "";

  const eventPhotoOut = hasAsset
    ? sourceMedia
    : normalizeEventPhotoForApi(f.event_photo) || null;

  const showLogo = f.show_logo_on_ticket === true;
  const logoNormalized = normalizeEventPhotoForApi(f.logo_photo);

  const brandLogoOut = showLogo
    ? logoNormalized
      ? logoNormalized
      : null
    : null;

  return {
    enable_component: true,
    customer_name: String(f.customer_name ?? "").trim(),
    event_name: String(f.event_name ?? "").trim(),
    description: String(f.description ?? "").trim(),
    start_time: eventTicketDateToApi(f.start_time),
    end_time: eventTicketDateToApi(f.end_time),
    venue: String(f.venue ?? "").trim(),
    event_photo: eventPhotoOut,
    brand_logo: brandLogoOut,
    show_qr_on_ticket: f.show_qr_on_ticket !== false,
    show_card_background: home.show_card_background !== false,
    show_brand_logo: showLogo,
    order: 1,
  };
}
