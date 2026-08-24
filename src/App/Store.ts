import { configureStore } from "@reduxjs/toolkit";
import LoginReducer from "../Features/Auth/LoginSlice";

export const Store = configureStore({
  reducer: LoginReducer,
});
