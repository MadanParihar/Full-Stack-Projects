import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const shoppingSlice = createSlice({
  name: "shopping",
  initialState: {
    items: [],
    cart: [],
  },
  reducers: {
    setItems: (state, action) => {
      state.items = action.payload;
    },
    addToCart: (state, action) => {
      const item = state.cart.find((i) => i.title === action.payload.title);
      if (item) {
        item.qty += 1;
      } else {
        state.cart.push({ ...action.payload, qty: 1 });
      }
    },
    incrementItem: (state, action) => {
      const item = state.cart.find((i) => i.title === action.payload.title);
        if (item) { item.qty += 1; }
    },
    decrementItem: (state, action) => {
      const item = state.cart.find((i) => i.title === action.payload.title);
        if (item && item.qty > 1) { item.qty -= 1; }
        else {
            state.cart = state.cart.filter((i) => i.title !== action.payload.title);
        }
    },
    removeItem: (state, action) => {
      state.cart = state.cart.filter((i) => i.title !== action.payload.title);
    },
  },
});

export const { setItems, addToCart, incrementItem, decrementItem, removeItem } = shoppingSlice.actions;

export const fetchShopping = () => async (dispatch) => {
  try {
    const res = await axios.get("http://localhost:3000/shopping");
    dispatch(setItems(res.data));
  } catch (err) {
    console.error(err);
  }
};

export default shoppingSlice.reducer;

