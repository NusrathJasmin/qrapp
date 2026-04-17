import { normalizeEventPhotoForApi } from "./buildEventTicketPayload";

/** `product` object for create/update API (Product QR type). */
export function buildProductApiPayload(productState) {
  const s = productState || {};
  const header = s.header || {};
  const images = header.images || {};
  const photoRows = Array.isArray(images.photo_image) ? images.photo_image : [];
  const photo_image = photoRows.map((row, i) => ({
    order:
      row?.order === "" || row?.order === null || row?.order === undefined
        ? i
        : Number(row.order) || i,
    photo: normalizeEventPhotoForApi(row?.photo),
  }));

  const product_section = s.product_section || {};
  const products = (Array.isArray(product_section.products) ? product_section.products : [])
    .map((row, i) => ({
      name: String(row?.name ?? "").trim(),
      description: String(row?.description ?? "").trim(),
      rating: Number(row?.rating) || 0,
      price: String(row?.price ?? "").trim(),
      image_ratio: String(row?.image_ratio ?? "1:1").trim(),
      button_label: String(row?.button_label ?? "").trim(),
      image: normalizeEventPhotoForApi(row?.image),
      link: String(row?.link ?? "").trim(),
      order:
        row?.order === "" || row?.order === null || row?.order === undefined
          ? i + 1
          : Number(row.order) || i + 1,
    }))
    .filter((row) => row.name || row.description || row.image || row.price || row.link);
  const normalizedProducts =
    products.length > 0
      ? products
      : [
          {
            name: "",
            description: "",
            rating: 0,
            price: "",
            image_ratio: "1:1",
            button_label: "Buy now",
            image: "",
            link: "",
            order: 1,
          },
        ];
  const more_info = (Array.isArray(product_section.more_info) ? product_section.more_info : [])
    .map((row, i) => ({
      label: String(row?.label ?? "").trim(),
      value: String(row?.value ?? "").trim(),
      order:
        row?.order === "" || row?.order === null || row?.order === undefined
          ? i + 1
          : Number(row.order) || i + 1,
    }))
    .filter((row) => row.label || row.value);

  return {
    header: {
      enable_component: header.enable_component !== false,
      title: String(header.title ?? "").trim(),
      subtitle: String(header.subtitle ?? "").trim(),
      description: String(header.description ?? "").trim(),
      brand_logo: normalizeEventPhotoForApi(header.brand_logo),
      order: Number(header.order) || 1,
      images: {
        order: Number(images.order) || 8,
        title: String(images.title ?? "").trim(),
        title_text_allignment: String(images.title_text_allignment ?? "Left").trim(),
        desc_text_allignment: String(images.desc_text_allignment ?? "Left").trim(),
        photo_image,
      },
    },
    product_section: {
      enable_component: product_section.enable_component !== false,
      title: String(product_section.title ?? "").trim(),
      description: String(product_section.description ?? "").trim(),
      view_type: "list",
      show_card_background: product_section.show_card_background !== false,
      order: Number(product_section.order) || 6,
      products: normalizedProducts,
      more_info,
    },
  };
}
