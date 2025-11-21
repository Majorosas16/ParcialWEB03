import { configureStore } from "@reduxjs/toolkit";
import  productsSlice from "./slices/products";
import  usersSlice  from "./slices/user";

export const store = configureStore({
  reducer: {
    products: productsSlice,
    users: usersSlice,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
