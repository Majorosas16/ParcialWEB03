import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../types/Product";

interface sliceType {
    apiData: Product[],
    cart: Product[]
}

const initialState: sliceType = {
  apiData: [],
  cart: []
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  
  reducers: {

    saveCart: (state, action: PayloadAction<Product>) => {
      state.cart = [...state.cart, action.payload];
    },

    saveProducts: (state, action: PayloadAction<Product>) => {
      state.apiData = [...state.apiData, action.payload];
    },


    saveApi: (state, action) => {
        state.apiData = action.payload;
    },

    deleteProducts: (state, action: PayloadAction<number|string>) => {
        state.apiData =  state.apiData.filter((p)=> p.id !== action.payload)
    },

  },
});

//Destructurar las actions para exportarlas de manera individual
export const { saveApi, saveProducts, saveCart, deleteProducts } = productsSlice.actions;

//Exportar el reducer del slice
export default productsSlice.reducer;