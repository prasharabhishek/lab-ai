import { createSlice } from "@reduxjs/toolkit";
import {
  imageUploadAsync,
  loginAsync,
  registerAsync,
  saveTransactionAsync,
  secretKeyAsync,
} from "../../actions/auth";
const initialState = {
  status: "idle",
  authLoading: false,
  register: {},
  imageresposne: {},
  stripeKey: {},
  saveTransactions: {},
  login: {}
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearloginState: (state) => {
      state.login = {};
      state.register = {};
      state.changePassword = {}
    },
    clearForgotState: (state) => {
      state.forgotPassword = {};
    },
    clearResetState: (state) => {
      state.resetPassword = {};
    },
    sideBarToggleState: (state, payload) => {
      state.sideBar = payload.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // register api cases

      .addCase(registerAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.register = action.payload;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(imageUploadAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(imageUploadAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.imageresposne = action.payload;
      })
      .addCase(imageUploadAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(secretKeyAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(secretKeyAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.stripeKey = action.payload;
      })
      .addCase(secretKeyAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(saveTransactionAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(saveTransactionAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.saveTransactions = action.payload;
      })
      .addCase(saveTransactionAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(loginAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.login = action.payload;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })
  },
});
export const {
  clearloginState,
  clearForgotState,
  clearResetState,
  sideBarToggleState
} = authSlice.actions;
export default authSlice.reducer;
