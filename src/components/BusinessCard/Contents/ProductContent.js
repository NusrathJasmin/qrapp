import React, { useEffect, useRef } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import upload from "../../../assets/images/svg/QR/uplod.svg";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import ToggleButton from "../../../helpers/ToggleButton";
import { initialProductState, setProductData, selectProductData } from "../../../Store/Product";
import { bcHelpText, bcInput, bcLabel, bcTextarea } from "./formTheme";
import {
  MIN_RELATED_IMAGE_ROWS,
  PRODUCT_RELATED_DEMO_IMAGES,
} from "../../../helpers/productDemoPlaceholders";

function ensureMinRelatedImageRows(rows) {
  const out = Array.isArray(rows) ? [...rows] : [];
  while (out.length < MIN_RELATED_IMAGE_ROWS) {
    out.push({ order: out.length, photo: "" });
  }
  return out;
}

const logoUploadBoxClass =
  "w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-violet-50/40 flex items-center justify-center cursor-pointer hover:border-violet-300 hover:bg-violet-50/60 transition-colors p-2";

const logoDeleteBtnClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-600 shadow-sm hover:bg-rose-50 hover:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-400/50 transition-colors";

function mergeFormDefaults(reduxData, fields) {
  const base = JSON.parse(
    JSON.stringify({ ...initialProductState, ...(reduxData || {}), ...(fields || {}) })
  );
  base.header = base.header || {};
  base.header.brand_logo = String(base.header.brand_logo ?? "");
  base.header.images = base.header.images || {};
  if (!Array.isArray(base.header.images.photo_image)) {
    base.header.images.photo_image = [];
  }
  while (base.header.images.photo_image.length < MIN_RELATED_IMAGE_ROWS) {
    base.header.images.photo_image.push({
      order: base.header.images.photo_image.length,
      photo: "",
    });
  }
  base.product_section = base.product_section || {};
  if (!Array.isArray(base.product_section.products) || base.product_section.products.length === 0) {
    base.product_section.products = [
      {
        name: "Product",
        description: "",
        rating: 5,
        price: "",
        image_ratio: "1:1",
        button_label: "Buy now",
        image: "",
        link: "",
        order: 1,
      },
    ];
  }
  if (!Array.isArray(base.product_section.more_info) || base.product_section.more_info.length === 0) {
    base.product_section.more_info = [{ label: "", value: "", order: 1 }];
  }
  return base;
}

function normalizeForRedux(raw) {
  const h = raw.header || {};
  const imgs = h.images || {};
  const photo_image = ensureMinRelatedImageRows(
    (Array.isArray(imgs.photo_image) ? imgs.photo_image : []).map((row, i) => ({
      order: i,
      photo: String(row?.photo ?? ""),
    }))
  ).map((row, i) => ({ ...row, order: i }));
  const ps = raw.product_section || {};
  const products = (Array.isArray(ps.products) ? ps.products : [])
    .map((row, i) => ({
      name: String(row?.name ?? "").trim(),
      description: String(row?.description ?? "").trim(),
      rating:
        row?.rating === "" || row?.rating === null || row?.rating === undefined
          ? 0
          : Number(row.rating) || 0,
      price: String(row?.price === null || row?.price === undefined ? "" : row.price).trim(),
      image_ratio: String(row?.image_ratio ?? "1:1").trim(),
      button_label: String(row?.button_label ?? "").trim(),
      image: String(row?.image ?? ""),
      link: String(row?.link ?? "").trim(),
      order: i + 1,
    }))
    .filter((row) => row.name || row.description || row.image || row.price || row.link);
  const normalizedProducts =
    products.length > 0
      ? products
      : [
          {
            name: "Product",
            description: "",
            rating: 5,
            price: "",
            image_ratio: "1:1",
            button_label: "Buy now",
            image: "",
            link: "",
            order: 1,
          },
        ];
  const more_info = (Array.isArray(ps.more_info) ? ps.more_info : [])
    .map((row, i) => ({
      label: String(row?.label ?? "").trim(),
      value: String(row?.value ?? "").trim(),
      order: i + 1,
    }))
    .filter((row) => row.label || row.value);

  return {
    header: {
      enable_component: Boolean(h.enable_component),
      title: String(h.title ?? "").trim(),
      subtitle: String(h.subtitle ?? "").trim(),
      description: String(h.description ?? "").trim(),
      brand_logo: String(h.brand_logo ?? ""),
      order: 1,
      images: {
        order: 8,
        title: String(imgs.title ?? "").trim(),
        title_text_allignment: String(imgs.title_text_allignment ?? "Left").trim(),
        desc_text_allignment: String(imgs.desc_text_allignment ?? "Left").trim(),
        photo_image,
      },
    },
    product_section: {
      enable_component: Boolean(ps.enable_component),
      title: String(ps.title ?? "").trim(),
      description: String(ps.description ?? "").trim(),
      view_type: "list",
      show_card_background: Boolean(ps.show_card_background),
      order: 6,
      products: normalizedProducts,
      more_info,
    },
  };
}

function ProductContent({ fields }) {
  const dispatch = useDispatch();
  const productData = useSelector(selectProductData);
  const fileInputRefs = useRef({});

  const { register, watch, setValue, control } = useForm({
    defaultValues: mergeFormDefaults(productData, fields),
  });

  const { fields: photoFields, append: appendPhoto, remove: removePhoto } = useFieldArray({
    control,
    name: "header.images.photo_image",
  });
  const { fields: infoFields, append: appendInfo, remove: removeInfo } = useFieldArray({
    control,
    name: "product_section.more_info",
  });
  const { fields: productFields, append: appendProduct, remove: removeProduct } = useFieldArray({
    control,
    name: "product_section.products",
  });

  const formData = watch();
  const prevReduxPayload = useRef(null);

  const readFileAsDataUrl = (file, cb) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      cb(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const reduxPayload = normalizeForRedux(formData);
    const changed =
      JSON.stringify(prevReduxPayload.current) !== JSON.stringify(reduxPayload);
    if (changed) {
      dispatch(setProductData(reduxPayload));
      prevReduxPayload.current = reduxPayload;
    }
  }, [formData, dispatch]);

  return (
    <div className="h-100 w-full md:w-full text-slate-700">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200/70 overflow-hidden flex flex-col">
        <div className="p-4 md:p-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
              <span className="text-violet-700 font-bold text-[10px]">PRD</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                Product QR code
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
                Build a single product detail page with logo, details, photos, and key info.
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200/80 mt-5 mb-5" />

          <div className="bg-violet-50/40 w-full p-5 rounded-2xl border border-slate-200/70 flex flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-violet-700">HEADER</p>
                <p className={bcHelpText}>Top section with brand details.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-600">Enable</span>
                <ToggleButton
                  isToggled={Boolean(formData.header?.enable_component)}
                  onClick={() =>
                    setValue("header.enable_component", !formData.header?.enable_component, {
                      shouldDirty: true,
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-700">Brand logo</p>
              <div className="flex flex-wrap gap-3 items-center">
                {formData.header?.brand_logo ? (
                  <img
                    src={formData.header.brand_logo}
                    alt="Brand logo"
                    className="w-24 h-24 rounded-2xl object-contain bg-slate-50 border border-slate-200 p-1"
                  />
                ) : null}
                <button
                  type="button"
                  className={logoUploadBoxClass}
                  onClick={() => fileInputRefs.current.brandLogo?.click()}
                  aria-label="Upload brand logo"
                >
                  <img src={upload} className="w-6 h-6 object-contain opacity-70" alt="" />
                  <input
                    type="file"
                    ref={(el) => {
                      fileInputRefs.current.brandLogo = el;
                    }}
                    accept="image/jpeg,image/png,image/webp,image/svg+xml"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      readFileAsDataUrl(file, (url) =>
                        setValue("header.brand_logo", url, { shouldDirty: true })
                      );
                      e.target.value = "";
                    }}
                  />
                </button>
                {formData.header?.brand_logo ? (
                  <button
                    type="button"
                    className={logoDeleteBtnClass}
                    onClick={() => setValue("header.brand_logo", "", { shouldDirty: true })}
                    aria-label="Remove brand logo"
                    title="Remove brand logo"
                  >
                    <img src={deleteIcon} className="w-5 h-5" alt="" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={bcLabel} htmlFor="prd_header_title">
                  Header title
                </label>
                <input
                  id="prd_header_title"
                  {...register("header.title")}
                  className={bcInput}
                  placeholder="Featured Product"
                />
              </div>
              <div className="md:col-span-2">
                <label className={bcLabel} htmlFor="prd_header_subtitle">
                  Header subtitle
                </label>
                <input
                  id="prd_header_subtitle"
                  {...register("header.subtitle")}
                  className={bcInput}
                  placeholder="Product details"
                />
              </div>
              <div className="md:col-span-2">
                <label className={bcLabel} htmlFor="prd_header_desc">
                  Header description
                </label>
                <textarea
                  id="prd_header_desc"
                  {...register("header.description")}
                  className={bcTextarea}
                  placeholder="Short brand or product intro."
                />
              </div>
            </div>

            <div className="border-t border-slate-200/80 pt-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                RELATED IMAGES
              </p>

              <div className="space-y-3">
                {photoFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex flex-col gap-2 p-3 rounded-2xl border border-slate-200/80 bg-white/80"
                  >
                    <span className="text-[11px] font-medium text-slate-600">
                      Image {index + 1}
                    </span>
                    <div className="flex flex-wrap gap-3 items-center">
                      {(() => {
                        const userPhoto = String(
                          formData.header?.images?.photo_image?.[index]?.photo ?? ""
                        ).trim();
                        const demoSrc =
                          PRODUCT_RELATED_DEMO_IMAGES[
                            index % PRODUCT_RELATED_DEMO_IMAGES.length
                          ];
                        return (
                          <div className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                            <img
                              src={userPhoto || demoSrc}
                              alt=""
                              className={`w-full h-full object-contain bg-slate-50 p-1 ${userPhoto ? "" : "opacity-90"}`}
                            />
                            {!userPhoto ? (
                              <span className="absolute bottom-1 left-1 right-1 rounded bg-black/55 px-1 py-0.5 text-center text-[9px] font-medium text-white">
                                Demo
                              </span>
                            ) : null}
                          </div>
                        );
                      })()}
                      <button
                        type="button"
                        className={logoUploadBoxClass}
                        onClick={() => fileInputRefs.current[`photo_${index}`]?.click()}
                        aria-label="Upload related image"
                      >
                        <img src={upload} className="w-6 h-6 object-contain opacity-70" alt="" />
                        <input
                          type="file"
                          ref={(el) => {
                            fileInputRefs.current[`photo_${index}`] = el;
                          }}
                          accept="image/jpeg,image/png,image/webp,image/svg+xml"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            readFileAsDataUrl(file, (url) =>
                              setValue(`header.images.photo_image.${index}.photo`, url, {
                                shouldDirty: true,
                              })
                            );
                            e.target.value = "";
                          }}
                        />
                      </button>
                      {photoFields.length > MIN_RELATED_IMAGE_ROWS ||
                      formData.header?.images?.photo_image?.[index]?.photo ? (
                        <button
                          type="button"
                          className={logoDeleteBtnClass}
                          onClick={() => {
                            if (photoFields.length > MIN_RELATED_IMAGE_ROWS) {
                              removePhoto(index);
                            } else {
                              setValue(`header.images.photo_image.${index}.photo`, "", {
                                shouldDirty: true,
                              });
                            }
                          }}
                          aria-label={
                            photoFields.length > MIN_RELATED_IMAGE_ROWS
                              ? "Remove this image row"
                              : "Clear related image"
                          }
                          title={
                            photoFields.length > MIN_RELATED_IMAGE_ROWS
                              ? "Remove this image row"
                              : "Clear related image"
                          }
                        >
                          <img src={deleteIcon} className="w-5 h-5" alt="" />
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="text-xs font-semibold text-violet-700 hover:text-violet-900"
                  onClick={() =>
                    appendPhoto({
                      order: photoFields.length,
                      photo: "",
                    })
                  }
                >
                  + Add related image
                </button>
              </div>
            </div>

            <div className="border-t border-slate-200/80 pt-5 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-semibold tracking-wider text-violet-700">
                  PRODUCT DETAILS
                </p>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-600">Enable</span>
                    <ToggleButton
                      isToggled={Boolean(formData.product_section?.enable_component)}
                      onClick={() =>
                        setValue(
                          "product_section.enable_component",
                          !formData.product_section?.enable_component,
                          { shouldDirty: true }
                        )
                      }
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-600">Card background</span>
                    <ToggleButton
                      isToggled={Boolean(formData.product_section?.show_card_background)}
                      onClick={() =>
                        setValue(
                          "product_section.show_card_background",
                          !formData.product_section?.show_card_background,
                          { shouldDirty: true }
                        )
                      }
                    />
                  </div>
                </div>
              </div>

              <input type="hidden" {...register("product_section.view_type")} defaultValue="list" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={bcLabel} htmlFor="prd_sec_title">
                    Details section title
                  </label>
                  <input
                    id="prd_sec_title"
                    {...register("product_section.title")}
                    className={bcInput}
                    placeholder="Product information"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={bcLabel} htmlFor="prd_sec_desc">
                    Details section description
                  </label>
                  <textarea
                    id="prd_sec_desc"
                    {...register("product_section.description")}
                    className={bcTextarea}
                    placeholder="Everything customers should know."
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200/80 bg-white/90 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-800">Product list</p>
                </div>

                {productFields.map((productField, index) => (
                  <div
                    key={productField.id}
                    className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 rounded-2xl border border-violet-200/70 bg-violet-50/60"
                  >
                    <div className="md:col-span-2 flex flex-wrap gap-3 items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600">Product {index + 1}</span>
                      {productFields.length > 1 ? (
                        <button
                          type="button"
                          className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                          onClick={() => removeProduct(index)}
                        >
                          Remove product
                        </button>
                      ) : null}
                    </div>

                    <div className="md:col-span-2 flex flex-wrap gap-3 items-center">
                      {formData.product_section?.products?.[index]?.image ? (
                        <img
                          src={formData.product_section.products[index].image}
                          alt=""
                          className="w-24 h-24 shrink-0 rounded-2xl object-contain bg-slate-50 p-1 border border-slate-200"
                        />
                      ) : (
                        <div className="w-24 h-24 shrink-0 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-[10px] text-slate-400 text-center px-1">
                          No image
                        </div>
                      )}
                      <button
                        type="button"
                        className={logoUploadBoxClass}
                        onClick={() => fileInputRefs.current[`productImage_${index}`]?.click()}
                        aria-label={`Upload product image ${index + 1}`}
                      >
                        <img src={upload} className="w-6 h-6 opacity-70" alt="" />
                        <input
                          type="file"
                          ref={(el) => {
                            fileInputRefs.current[`productImage_${index}`] = el;
                          }}
                          accept="image/jpeg,image/png,image/webp,image/svg+xml"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            readFileAsDataUrl(file, (url) =>
                              setValue(`product_section.products.${index}.image`, url, {
                                shouldDirty: true,
                              })
                            );
                            e.target.value = "";
                          }}
                        />
                      </button>
                      {formData.product_section?.products?.[index]?.image ? (
                        <button
                          type="button"
                          className={logoDeleteBtnClass}
                          onClick={() =>
                            setValue(`product_section.products.${index}.image`, "", {
                              shouldDirty: true,
                            })
                          }
                          aria-label={`Remove product image ${index + 1}`}
                        >
                          <img src={deleteIcon} className="w-5 h-5" alt="" />
                        </button>
                      ) : null}
                    </div>

                    <div>
                      <label className={bcLabel}>Product name</label>
                      <input
                        {...register(`product_section.products.${index}.name`)}
                        className={bcInput}
                        placeholder="Smart Fitness Watch"
                      />
                    </div>
                    <div>
                      <label className={bcLabel}>Price</label>
                      <input
                        type="text"
                        inputMode="decimal"
                        {...register(`product_section.products.${index}.price`)}
                        className={bcInput}
                        placeholder="$29.99"
                      />
                    </div>
                    <div>
                      <label className={bcLabel}>Rating (0-5)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        {...register(`product_section.products.${index}.rating`)}
                        className={bcInput}
                      />
                    </div>
                    <div>
                      <label className={bcLabel}>Image ratio</label>
                      <select
                        {...register(`product_section.products.${index}.image_ratio`)}
                        className={bcInput}
                      >
                        <option value="1:1">1:1</option>
                        <option value="4:3">4:3</option>
                        <option value="16:9">16:9</option>
                        <option value="3:4">3:4</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className={bcLabel}>Product description</label>
                      <textarea
                        {...register(`product_section.products.${index}.description`)}
                        className={bcTextarea}
                        placeholder="Describe the product features and value."
                      />
                    </div>
                    <div>
                      <label className={bcLabel}>Button label</label>
                      <input
                        {...register(`product_section.products.${index}.button_label`)}
                        className={bcInput}
                        placeholder="Buy now"
                      />
                    </div>
                    <div>
                      <label className={bcLabel}>Button/link URL</label>
                      <input
                        {...register(`product_section.products.${index}.link`)}
                        className={bcInput}
                        placeholder="https://"
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="text-xs font-semibold text-violet-700 hover:text-violet-900"
                  onClick={() =>
                    appendProduct({
                      name: "Product",
                      description: "",
                      rating: 5,
                      price: "",
                      image_ratio: "1:1",
                      button_label: "Buy now",
                      image: "",
                      link: "",
                      order: productFields.length + 1,
                    })
                  }
                >
                  + Add product
                </button>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200/80 bg-white/90 space-y-3">
                <p className="text-sm font-semibold text-slate-800">More information</p>
                <p className={bcHelpText}>
                  Add key-value details such as SKU, warranty, color, size, material, etc.
                </p>
                {infoFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className={bcLabel}>Label</label>
                      <input
                        {...register(`product_section.more_info.${index}.label`)}
                        className={bcInput}
                        placeholder="Warranty"
                      />
                    </div>
                    <div>
                      <label className={bcLabel}>Value</label>
                      <input
                        {...register(`product_section.more_info.${index}.value`)}
                        className={bcInput}
                        placeholder="12 months"
                      />
                    </div>
                    <div className="flex items-end justify-end">
                      {infoFields.length > 1 ? (
                        <button
                          type="button"
                          className="text-xs font-semibold text-rose-600 hover:text-rose-700 pb-3"
                          onClick={() => removeInfo(index)}
                        >
                          Remove
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="text-xs font-semibold text-violet-700 hover:text-violet-900"
                  onClick={() =>
                    appendInfo({
                      label: "",
                      value: "",
                      order: infoFields.length + 1,
                    })
                  }
                >
                  + Add more info row
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductContent;
