


import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./counterSlice";
export const myReduxStore=configureStore({
  reducer:{
    counter:counterSlice.reducers,
  }
});

