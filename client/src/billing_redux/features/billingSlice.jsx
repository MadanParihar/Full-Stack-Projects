import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
  items: [],       
  qty: {}       
};

export const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {
    setBillings: (state,action)=>{
        state.items = action.payload;
    },
    incrementQty: (state, action) => {
      const index = action.payload;
      state.qty[index] = (state.qty[index] || 0) + 1;
    },
    decrementQty: (state, action) => {
      const index = action.payload;
      state.qty[index] = state.qty[index] > 0 ? state.qty[index] - 1 : 0;
    }
  }
});


export const { setBillings,setItems, incrementQty, decrementQty } = billingSlice.actions;

export const fetchBillings = () => async (dispatch) =>{
    try{
        const billings  = await axios.get("http://localhost:3000/billings")
        dispatch(setBillings(billings.data));
    }
    catch(err)
    {
        console.error(err);
    }
}


export const additem = (data) => async () =>{
    try{
        await axios.post("http://localhost:3000/billings",data)
    }
    catch(err)
    {
        console.error(err);
    }
}

export const decrement = (index, id) => async (dispatch, getState) => {
  const { qty } = getState().billing;
  if (qty[index] > 0) {
    dispatch(decrementQty(index));
  } else {
    try {
      await axios.delete(`http://localhost:3000/billings/${id}`);
      dispatch(fetchBillings());
    } catch (err) {
      console.error(err);
    }
  }
};


export default billingSlice.reducer;
