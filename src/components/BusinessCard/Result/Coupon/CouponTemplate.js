import React, { useState } from "react";
import { useSelector } from "react-redux";
import { initialCouponState, selectCouponData } from "../../../../Store/Coupon";

/** Parses `sale_badge_text` like "50% OFF" into display parts. */
export function parseSaleBadgeText(raw) {
  const s = String(raw || "").trim();
  if (!s) return { value: "", showPercent: false, suffix: "OFF" };
  const m = /^(\d+)\s*%?\s*(.+)?$/i.exec(s);
  if (!m) return { value: s, showPercent: false, suffix: "" };
  const rest = String(m[2] || "").trim();
  return {
    value: m[1],
    showPercent: true,
    suffix: rest || "OFF",
  };
}

const headerMaskStyle = {
  WebkitMaskImage:
    "radial-gradient(circle at 10px 0, transparent 8px, black 9px)",
  maskImage: "radial-gradient(circle at 10px 0, transparent 8px, black 9px)",
  WebkitMaskSize: "20px 11px",
  maskSize: "20px 11px",
  WebkitMaskRepeat: "repeat-x",
  maskRepeat: "repeat-x",
  WebkitMaskPosition: "0 0",
  maskPosition: "0 0",
};

/**
 * Vertical coupon / ticket layout (purple header + scalloped top, grey rounded body, hero discount).
 */
function CouponTemplate({ items={}, fromPublicPage = false, className = "" }) {
  const couponFromStore = useSelector(selectCouponData) ?? initialCouponState;
  const couponFromPublic =
    fromPublicPage && items && typeof items === "object" && !Array.isArray(items)
      ? items.coupon
      : null;
  const c = {
    ...initialCouponState,
    ...(couponFromStore || {}),
    ...(couponFromPublic || {}),
  };
  const showInnerCard = c.show_card_background !== false;
  const parsed = parseSaleBadgeText(c.sale_badge_text);
  const value = parsed.value ?? "";
  const suffixText = parsed.suffix ?? "OFF";
  const hasParsedHero = Boolean(value && parsed.showPercent);
  const [showCouponCodeView, setShowCouponCodeView] = useState(false);
  const couponCode = String(c.coupon_id || "AMZ50OFF2026").trim();
  const validityText =
    c.valid_from && c.valid_to
      ? `${c.valid_from} — ${c.valid_to}`
      : String(c.valid_to || c.valid_from || "Limited time offer").trim();

  const purple = "#7c3aed";
  const purpleBorder = "#5b21b6";
  const isPublic = fromPublicPage === true;

  return (
    <div
      className={`w-full ${isPublic ? "max-w-[320px]" : "max-w-[280px]"} mx-auto ${className}`}
      style={{ color: "#0f172a" }}
    >
      {/* Outer ticket frame: dark purple with scalloped top */}
      <div
        className="relative overflow-hidden rounded-b-2xl shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
        style={{
          backgroundColor: purpleBorder,
          padding: showInnerCard ? "10px 10px 10px" : "0",
        }}
      >
        <div
          className="relative overflow-hidden rounded-b-xl"
          style={{ backgroundColor: purple }}
        >
          {/* Scalloped top edge (holes show parent / page background) */}
          <div
            className="w-full"
            style={{
              ...headerMaskStyle,
              minHeight: 14,
              backgroundColor: purple,
            }}
          />

          <div className={`${isPublic ? "px-5 pb-6 pt-2" : "px-4 pb-5 pt-1"} text-center`}>
            <p
              className={`${isPublic ? "text-[24px]" : "text-[22px]"} font-black tracking-[0.35em] leading-none`}
              style={{ color: "#d4d4d8" }}
            >
              COUPON
            </p>
          </div>

          {/* Inner grey card — rounded top, sits inside red frame */}
          <div
            className={`mx-2 mb-2 rounded-t-[18px] ${isPublic ? "px-5 pb-6 pt-5" : "px-4 pb-5 pt-4"} ${
              showInnerCard ? "" : "border border-dashed border-white/40 bg-white/5"
            }`}
            style={
              showInnerCard
                ? { backgroundColor: "#ffffff", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)" }
                : { backgroundColor: "rgba(255,255,255,0.08)" }
            }
          >
            {!showCouponCodeView ? (
              <>
                <p className="text-center text-[11px] font-semibold tracking-[0.2em] text-slate-500 uppercase">
                  Discount
                </p>

                <div
                  className="mt-2 border-0 border-t border-dashed border-slate-400/80"
                  style={{ borderTopWidth: 1 }}
                />

                <div className="mt-4 flex items-start justify-center gap-1">
                  {hasParsedHero ? (
                    <>
                      <span className={`${isPublic ? "text-[62px]" : "text-[56px]"} font-black leading-[0.82] tracking-tight text-slate-900`}>
                        {value}
                      </span>
                      <div className="flex flex-col items-start pt-1 leading-none">
                        <span className="text-[28px] font-black leading-[0.75] text-slate-900">%</span>
                        <span className="mt-0.5 text-[13px] font-bold tracking-wide text-slate-900">
                          {suffixText || "OFF"}
                        </span>
                      </div>
                    </>
                  ) : c.sale_badge_text ? (
                    <span className="pb-1 text-3xl font-black tracking-tight text-slate-900">
                      {c.sale_badge_text}
                    </span>
                  ) : (
                    <>
                      <span className={`${isPublic ? "text-[62px]" : "text-[56px]"} font-black leading-[0.82] tracking-tight text-slate-900`}>
                        50
                      </span>
                      <div className="flex flex-col items-start pt-1 leading-none">
                        <span className="text-[28px] font-black leading-[0.75] text-slate-900">%</span>
                        <span className="mt-0.5 text-[13px] font-bold tracking-wide text-slate-900">OFF</span>
                      </div>
                    </>
                  )}
                </div>

                {c.company_logo ? (
                  <div className="mt-4 flex justify-center">
                    <img
                      src={c.company_logo}
                      alt=""
                      className="h-8 w-auto max-w-[140px] object-contain opacity-90"
                    />
                  </div>
                ) : null}

                {c.company_name ? (
                  <p className="mt-2 text-center text-xs font-semibold text-slate-600">
                    {c.company_name}
                  </p>
                ) : null}

                {c.headline ? (
                  <p className="mt-1 text-center text-sm font-bold text-slate-800">
                    {c.headline}
                  </p>
                ) : null}

                {c.description ? (
                  <p className="mt-2 text-center text-[11px] leading-snug text-slate-600">
                    {c.description}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={() => setShowCouponCodeView(true)}
                  className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#7c3aed] py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5b21b6]"
                >
                  Get Coupon Code
                </button>
                {c.button_link ? (
                  <a
                    href={c.button_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex w-full items-center justify-center rounded-xl border border-[#7c3aed]/35 bg-white py-2.5 text-xs font-bold text-[#5b21b6] transition hover:bg-violet-50"
                  >
                    {c.button_label || "Shop now"}
                  </a>
                ) : null}
              </>
            ) : (
              <div className="py-1">
                <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-4 shadow-[0_12px_30px_rgba(91,33,182,0.18)]">
                  <div className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-violet-300/25 blur-2xl" />
                  <div className="pointer-events-none absolute -bottom-10 -left-8 h-24 w-24 rounded-full bg-indigo-300/20 blur-2xl" />
                  <p className="relative text-center text-[10px] font-semibold tracking-[0.2em] uppercase text-violet-700">
                    Coupon unlocked
                  </p>

                  <div className="relative mt-3 rounded-xl border border-violet-200/80 bg-white/85 px-3 py-3 text-center">
                    <p className="text-[9px] font-semibold tracking-[0.16em] uppercase text-violet-500">
                      Code
                    </p>
                    <p className="mt-1 text-2xl font-black tracking-[0.12em] text-violet-900">
                      {couponCode}
                    </p>
                  </div>

                  <div className="relative mt-3 rounded-xl border border-dashed border-violet-200 bg-violet-100/60 px-3 py-2 text-center">
                    <p className="text-[9px] font-semibold tracking-[0.14em] uppercase text-violet-600">
                      Validity
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-violet-800">{validityText}</p>
                  </div>

                  <div className="relative mt-4 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowCouponCodeView(false)}
                      aria-label="Close coupon code view"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-violet-200 bg-white/90 text-violet-700 shadow-sm transition hover:bg-violet-50"
                    >
                      ×
                    </button>
                  </div>

                </div>
              </div>
            )}

            {!showCouponCodeView && c.google_map_url ? (
              <a
                href={c.google_map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center text-[10px] font-semibold text-[#7c3aed] underline"
              >
                Map
              </a>
            ) : null}

            {!showCouponCodeView && c.terms_and_conditions ? (
              <p className="mt-3 text-[9px] leading-relaxed text-slate-500 text-center">
                {c.terms_and_conditions}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CouponTemplate;
