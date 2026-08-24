import { createSlice } from "@reduxjs/toolkit";
import api from "../../Hooks/useHttp";

const initialState = {};

export const LoginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    Login: async (_, action) => {
      try {
        const response = await api.post("/Login", action.payload);
        console.log(response.data);
      } catch (e: any) {
        console.log(e.message);
      }
    },
    Logout: (state, action) => {
      console.log(state, action);
    },
  },
});

export const { Login, Logout } = LoginSlice.actions;

export default LoginSlice.reducer;
