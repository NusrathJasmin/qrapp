import { configureStore } from "@reduxjs/toolkit";
import couponReducer from "./Coupon";
import eventReducer from "./Event";
import productReducer from "./Product";

const store = configureStore({
  reducer: {
    couponSlice: couponReducer,
    eventSlice: eventReducer,
    productSlice: productReducer,
  },
});

export default store;
