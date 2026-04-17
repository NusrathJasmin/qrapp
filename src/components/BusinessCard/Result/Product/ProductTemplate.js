import { useContext, useEffect, useMemo, useState } from "react";
import TemplateContext from "../../../../Context/TemplateContext";
import { resolveUserMediaFileUrl } from "../../../../helpers/UrlMaker";
import { TEMPLATE_ONE_THEME } from "../../../TemplateModel/PdfTemplate";
import { PRODUCT_RELATED_DEMO_IMAGES } from "../../../../helpers/productDemoPlaceholders";

const emptyState = {
  header: {},
  product_section: {},
};

function mediaSrc(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^data:/i.test(s) || /^blob:/i.test(s)) return s;
  const resolved = resolveUserMediaFileUrl(s);
  if (resolved) return resolved;
  if (/^[A-Za-z0-9+/=\s]+$/.test(s) && s.length > 40) {
    return `data:image/jpeg;base64,${s.replace(/\s/g, "")}`;
  }
  return s;
}

function parseAspectRatio(ratioStr) {
  const m = /^(\d+)\s*:\s*(\d+)$/.exec(String(ratioStr || "1:1").trim());
  if (!m) return "1 / 1";
  const a = Number(m[1]) || 1;
  const b = Number(m[2]) || 1;
  return `${a} / ${b}`;
}

function StarRow({ value }) {
  const v = Math.max(0, Math.min(5, Number(value) || 0));
  const full = Math.round(v);
  return (
    <span className="text-xs" title={`${v} / 5`}>
      <span className="text-amber-400">{"★".repeat(full)}</span>
      <span className="text-slate-300">{"☆".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

function mapPhotoRow(row) {
  if (!row || typeof row !== "object") return { photo: "" };
  return {
    photo: mediaSrc(row.photo),
  };
}

function mapProductRow(row) {
  if (!row || typeof row !== "object") return {};
  return {
    name: String(row.name ?? "").trim(),
    description: String(row.description ?? "").trim(),
    rating: Number(row.rating) || 0,
    price: String(row.price ?? "").trim(),
    image_ratio: String(row.image_ratio ?? "1:1").trim(),
    button_label: String(row.button_label ?? "").trim(),
    image: mediaSrc(row.image),
    link: String(row.link ?? "").trim(),
  };
}

function mapMoreInfoRow(row) {
  if (!row || typeof row !== "object") return {};
  return {
    label: String(row.label ?? "").trim(),
    value: String(row.value ?? "").trim(),
  };
}

function toExternalHref(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s}`;
}

function getProductTemplateState(passedItems, fromPublicPage) {
  if (!passedItems || typeof passedItems !== "object" || Array.isArray(passedItems)) {
    return emptyState;
  }

  if (fromPublicPage) {
    // Public Product responses can arrive as either:
    // 1) { product: { header, product_section, ... } }
    // 2) { header, product_section, ... }  (root-level fields)
    const p =
      passedItems.product && typeof passedItems.product === "object"
        ? passedItems.product
        : passedItems;
    if (!p || typeof p !== "object") return emptyState;
    const h = p.header || {};
    const imgs = h.images || {};
    return {
      header: {
        ...h,
        brand_logo: mediaSrc(h.brand_logo),
        images: {
          ...imgs,
          photo_image: Array.isArray(imgs.photo_image)
            ? imgs.photo_image.map(mapPhotoRow)
            : [],
        },
      },
      product_section: {
        ...(p.product_section || {}),
        products: Array.isArray(p.product_section?.products)
          ? p.product_section.products.map(mapProductRow)
          : [],
        more_info: Array.isArray(p.product_section?.more_info)
          ? p.product_section.more_info.map(mapMoreInfoRow)
          : [],
      },
    };
  }

  const h = passedItems.header || {};
  const imgs = h.images || {};
  return {
    header: {
      ...h,
      brand_logo: mediaSrc(h.brand_logo),
      images: {
        ...imgs,
        photo_image: Array.isArray(imgs.photo_image)
          ? imgs.photo_image.map(mapPhotoRow)
          : [],
      },
    },
    product_section: {
      ...(passedItems.product_section || {}),
      products: Array.isArray(passedItems.product_section?.products)
        ? passedItems.product_section.products.map(mapProductRow)
        : [],
      more_info: Array.isArray(passedItems.product_section?.more_info)
        ? passedItems.product_section.more_info.map(mapMoreInfoRow)
        : [],
    },
  };
}

function ProductTemplate({ items: passedItems, fromPublicPage = false }) {
  const { setTempData } = useContext(TemplateContext);
  const { header, product_section } = getProductTemplateState(passedItems, fromPublicPage);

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

  const imgMeta = header.images || {};
  const photos = [...(imgMeta.photo_image || [])].filter((p) =>
    String(p?.photo || "").trim()
  );
  const products = [...(product_section.products || [])];
  const visibleProducts = products.filter(
    (row) =>
      String(row?.name || "").trim() ||
      String(row?.description || "").trim() ||
      String(row?.image || "").trim() ||
      String(row?.price || "").trim() ||
      String(row?.link || "").trim()
  );
  const featuredProduct = products[0] || {};
  const moreInfo = [...(product_section.more_info || [])].filter(
    (row) => row?.label || row?.value
  );

  const carouselSlides = useMemo(() => {
    if (photos.length > 0) {
      return photos.map((p) => String(p?.photo || "").trim()).filter(Boolean);
    }
    if (featuredProduct.image) {
      return [featuredProduct.image];
    }
    return [...PRODUCT_RELATED_DEMO_IMAGES];
  }, [photos, featuredProduct.image]);

  const slideSignature = carouselSlides.join("|");
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [slideSignature]);

  useEffect(() => {
    if (carouselSlides.length <= 1) return undefined;
    const id = setInterval(() => {
      setActiveSlide((i) => (i + 1) % carouselSlides.length);
    }, 3000);
    return () => clearInterval(id);
  }, [slideSignature, carouselSlides.length]);

  const displaySlideIndex =
    carouselSlides.length === 0
      ? 0
      : Math.min(activeSlide, carouselSlides.length - 1);

  const heading = String(header.title || "Featured Product").trim() || "Featured Product";
  const subHeading =
    String(header.subtitle || header.description || "Product details").trim() ||
    "Product details";
  const aboutText = String(header.description || "Description").trim() || "Description";
  const brandLogo = mediaSrc(header.brand_logo);
  const showProducts = product_section.enable_component !== false;
  const showCardBg = product_section.show_card_background !== false;

  return (
    <div className="relative w-full min-h-0 max-w-full overflow-x-hidden bg-[#081b59] text-white rounded-[30px] p-3">
      <div className="rounded-[24px] border border-[#3550a3] bg-[#06184d] px-3.5 pt-3.5 pb-4 shadow-[0_20px_45px_rgba(2,10,35,0.55)]">
        {brandLogo ? (
          <div className="flex items-center justify-center">
            <span className="inline-flex h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] items-center justify-center rounded-2xl border border-white/40 bg-white/10 overflow-hidden p-1.5">
              <img
                src={brandLogo}
                alt=""
                className="max-h-full max-w-full w-auto h-auto object-contain"
              />
            </span>
          </div>
        ) : null}

        {header.enable_component !== false ? (
          <div className="mt-3 text-center">
            <h3 className="text-[17px] sm:text-lg font-semibold leading-tight !text-white">
              {heading}
            </h3>
            <p className="text-xs mt-0.5 !text-sky-100/90">{subHeading}</p>
          </div>
        ) : null}

        <div className="mt-3 rounded-2xl bg-[#9ec0f2] border border-white/15 p-2">
          <div
            className="rounded-xl overflow-hidden bg-[#83abe6] relative"
            style={{ aspectRatio: "5 / 4" }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Related images"
          >
            {carouselSlides.length > 0 ? (
              <img
                src={carouselSlides[displaySlideIndex]}
                alt=""
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[11px] text-white/70">
                Hero image
              </div>
            )}
          </div>
          {carouselSlides.length > 1 ? (
            <div className="mt-1.5 flex items-center justify-center gap-1.5" aria-hidden="true">
              {carouselSlides.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === displaySlideIndex ? "w-3 bg-white/90" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-3 rounded-xl bg-white px-3 py-2.5 text-center">
          <p className="text-base font-semibold !text-slate-900">{heading}</p>
          <p className="text-[11px] mt-0.5 !text-slate-600 break-words leading-relaxed">
            {aboutText}
          </p>
        </div>

        {showProducts ? (
          <div className="mt-3 space-y-2.5">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-white/80 uppercase">
              {String(product_section.title || "Product information").trim() || "Product information"}
            </p>
            {(visibleProducts.length > 0 ? visibleProducts : [featuredProduct]).map((product, idx) => {
              const productName = String(product?.name || "Product name").trim() || "Product name";
              const productDescription =
                String(product?.description || "Product description").trim() || "Product description";
              const actionLabel = String(product?.button_label || "Buy now").trim() || "Buy now";
              const productLink = toExternalHref(product?.link);
              return (
                <div
                  key={`prd-${idx}`}
                  className="rounded-xl border border-white/15 overflow-hidden"
                  style={{ backgroundColor: showCardBg ? "rgba(255,255,255,0.08)" : "transparent" }}
                >
                  <div
                    className="w-full overflow-hidden bg-black/20"
                    style={{ aspectRatio: parseAspectRatio(product?.image_ratio) }}
                  >
                    {product?.image ? (
                      <img src={product.image} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-white/65">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-2 space-y-1.5">
                    <p className="text-sm font-semibold">{productName}</p>
                    <p className="text-[10px] text-white/80 line-clamp-2">{productDescription}</p>
                    <div className="flex items-center justify-between">
                      <StarRow value={product?.rating} />
                      <span className="text-[11px] font-bold">
                        {String(product?.price ?? "").trim() || "—"}
                      </span>
                    </div>
                    {productLink ? (
                      <a
                        href={productLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full rounded-full bg-white text-[#12285f] text-[10px] font-semibold px-3 py-1.5 text-center"
                      >
                        {actionLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="w-full rounded-full bg-white/70 text-[#12285f] text-[10px] font-semibold px-3 py-1.5 cursor-not-allowed"
                        disabled
                      >
                        {actionLabel}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {String(product_section.description || "").trim() ? (
              <p className="text-[10px] text-white/80">{String(product_section.description).trim()}</p>
            ) : null}

            {moreInfo.length > 0 ? (
              <div className="rounded-xl border border-white/15 bg-black/10 p-2 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">
                  More information
                </p>
                {moreInfo.slice(0, 4).map((row, idx) => (
                  <div key={`${row.label}-${idx}`} className="flex items-start justify-between gap-2">
                    <span className="text-[10px] text-white/70">{row.label || "-"}</span>
                    <span className="text-[10px] text-right font-medium">{row.value || "-"}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

       
      </div>
    </div>
  );
}

export default ProductTemplate;
