import { createSlice } from "@reduxjs/toolkit";

/** Raw JPEG base64 (no prefix); prefixed when used in `<img src>` */
const SAMPLE_COMPANY_LOGO_BASE64 =
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIQEBAPEBIPEBAPEBAQDw8PFQ8QDw8PFRUWFhUVFRUYHSggGBolHRUVITEhJSkrMC4uFx8zODMuNygtLisBCgoKDg0OGhAQGi0lHR8tLS0tLS0tLS0rLS0tLS0tLSsvLS0tLS0tLS0rLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALcBEwMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAADBAACBQYBB//EADgQAAICAQIEBAQEBQMFAQAAAAECAAMRBCEFEjFBE1FhcQYigZEyQqHBB1Kx0fAjM/EUcoKS4WL/xAAaAQADAQEBAQAAAAAAAAAAAAABAgMABzxrYCxpJIgBZ2itrSSQiMWYwbCSSFABFIKyvEkkLRhd5RjPJIoUCcwDmSSOgpAGMoZJIR0FA2gXkkjNhAssC6z2SOggSJJJJTQx//Z";

export const initialCouponState = {
  company_name: "Amazon",
  company_logo: "",
  headline: "Mega Sale Offer",
  description: "Get amazing discounts on electronics and gadgets.",
  sale_badge_text: "50% OFF",
  coupon_id: "AMZ50OFF2026",
  valid_from: "2026-04-01",
  valid_to: "2026-04-30",
  terms_and_conditions:
    "Valid only on selected products. Cannot be combined with other offers.",
  button_label: "Shop Now",
  button_link: "https://amazon.in",
  address: "Amazon India Pvt Ltd, Bangalore",
  google_map_url: "https://maps.google.com/?q=Amazon+Bangalore",
  show_card_background: true,
  enable_component: true,
  order: 1,
};

const couponSlice = createSlice({
  name: "couponSlice",
  initialState: initialCouponState,
  reducers: {
    setCouponData: (state, action) => ({ ...state, ...(action.payload || {}) }),
    updateCouponData: (state, action) => {
      const { name, value } = action.payload || {};
      if (!name) return;
      state[name] = value;
    },
    replaceCouponData: (state, action) => ({ ...state, ...(action.payload || {}) }),
    resetCouponData: () => ({ ...initialCouponState }),
  },
});

export const {
  setCouponData,
  updateCouponData,
  replaceCouponData,
  resetCouponData,
} = couponSlice.actions;

export const selectCouponData = (state) => state.couponSlice;

export default couponSlice.reducer;
