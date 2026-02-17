import { createSlice } from "@reduxjs/toolkit";

export const counterSlice=createSlice({
  name:"counterSlice",
  initialState:0,
  reducers:{
    incre:(prevState,action)=>{ return prevState+1},
    decre:(prevState,action)=>{return prevState-1},
  }
});


export const {incre,decre}=counterSlice.actions;


