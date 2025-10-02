import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    selectedAddress: null,
}

const addressSlice = createSlice({
    name:"address",
    initialState,
    reducers:{
        SelectedAddress:(state, action)=>{
            state.selectedAddress = action.payload;
        }
    }
})

export const { SelectedAddress } = addressSlice.actions;
export default addressSlice.reducer;