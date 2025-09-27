import { configureStore } from "@reduxjs/toolkit";
import shoppingReducer from "../features/shoppingSlice";
export const shoppingStore = configureStore({
    reducer:{
        shopping:shoppingReducer,
    }
})