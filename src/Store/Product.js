import { createSlice } from "@reduxjs/toolkit";

export const initialProductState = {
  header: {
    enable_component: true,
    title: "",
    subtitle: "",
    description: "",
    /** Brand / company logo (data URL, absolute URL, or backend media path) */
    brand_logo: "",
    order: 1,
    images: {
      order: 8,
      title: "Related images",
      title_text_allignment: "Left",
      desc_text_allignment: "Left",
      photo_image: [
        { order: 0, photo: "" },
        { order: 1, photo: "" },
      ],
    },
  },
  product_section: {
    enable_component: true,
    title: "",
    description: "",
    view_type: "single",
    show_card_background: true,
    order: 6,
    products: [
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
    ],
    more_info: [{ label: "", value: "", order: 1 }],
  },
};

const productSlice = createSlice({
  name: "productSlice",
  initialState: initialProductState,
  reducers: {
    setProductData: (state, action) => ({ ...state, ...(action.payload || {}) }),
    updateProductData: (state, action) => {
      const { name, value } = action.payload || {};
      if (!name) return;
      state[name] = value;
    },
    replaceProductData: (state, action) => ({ ...state, ...(action.payload || {}) }),
    resetProductData: () => JSON.parse(JSON.stringify(initialProductState)),
  },
});

export const {
  setProductData,
  updateProductData,
  replaceProductData,
  resetProductData,
} = productSlice.actions;

export const selectProductData = (state) => state.productSlice;

export default productSlice.reducer;
