import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const fetchProducts = createAsyncThunk("products", async ()=>{
    let resp = await fetch('https://dummyjson.com/products');
    const jsonResponse = await resp.json();
    return jsonResponse.products
    
}) 


const initialState = {
    items:[],
    status:undefined,
    error:null
    
}

const ProductSlice = createSlice({
    name:"ProductSlice",
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
    }
})

export default ProductSlice.reducer;