import { createSlice } from "@reduxjs/toolkit";

const initialState = { cartItem: [] };

// sanitize
// initialState.cartItem = initialState.cartItem.filter(Boolean);

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setcart: (state, action) => {
             state.cartItem = action.payload || [];

        },
       
    },
});

export const { setcart } = cartSlice.actions;
export default cartSlice.reducer;
