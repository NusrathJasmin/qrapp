/** Strip `data:image/...;base64,` and keep raw base64 for API. */
function normalizeCouponLogoForApi(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  const m = /^data:image\/[^;]+;base64,(.+)$/i.exec(s);
  if (m) return m[1];
  return s;
}

/** Build `coupon` object for create/update API. */
export function buildCouponApiPayload(couponState) {
  const c = couponState || {};
  return {
    company_name: String(c.company_name ?? "").trim(),
    company_logo: normalizeCouponLogoForApi(c.company_logo),
    headline: String(c.headline ?? "").trim(),
    description: String(c.description ?? "").trim(),
    sale_badge_text: String(c.sale_badge_text ?? "").trim(),
    coupon_id: String(c.coupon_id ?? "").trim(),
    valid_from: String(c.valid_from ?? "").trim(),
    valid_to: String(c.valid_to ?? "").trim(),
    terms_and_conditions: String(c.terms_and_conditions ?? "").trim(),
    button_label: String(c.button_label ?? "").trim(),
    button_link: String(c.button_link ?? "").trim(),
    address: String(c.address ?? "").trim(),
    google_map_url: String(c.google_map_url ?? "").trim(),
  };
}

