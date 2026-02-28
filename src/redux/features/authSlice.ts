import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TUser } from "@/types/api";

type TAuthState = {
  user: TUser | null;
  token: string | null;
};

const initialState: TAuthState = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: TUser | null; token: string | null }>
    ) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;

export const useCurrentUser = (state: { auth: TAuthState }) => state.auth.user;
export const useCurrentToken = (state: { auth: TAuthState }) => state.auth.token;
