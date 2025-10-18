import { configureStore } from "@reduxjs/toolkit";
import React from "react";
import CartReducer from "./CartSlicer"

export const store = configureStore({
    reducer:{
        cartslice:CartReducer,
    }
})