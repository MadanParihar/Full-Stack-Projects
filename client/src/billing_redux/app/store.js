import { configureStore } from "@reduxjs/toolkit";
import billingReducer from "../features/billingSlice";

export const billingStore = configureStore({
  reducer: {
    billing:billingReducer,
  }
});
