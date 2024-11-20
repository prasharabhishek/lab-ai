import { createSlice } from "@reduxjs/toolkit";

import { generateKeysAsync, getAllScretKeysAsync } from "../../actions/vendor";
const initialState = {
  status: "idle",
  authLoading: false,
  getAllKeys:{},
  generateKeys:{}
};

export const vendorSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearloginState: (state) => {
      // state.login = {};
      // state.register = {};
      // state.changePassword = {}
    },
  },
  extraReducers: (builder) => {
    builder
      // register api cases

      .addCase(getAllScretKeysAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(getAllScretKeysAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.getAllKeys = action.payload;
      })
      .addCase(getAllScretKeysAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(generateKeysAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(generateKeysAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.generateKeys = action.payload;
      })
      .addCase(generateKeysAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

  },
});
// export const {
//   clearloginState,
//   clearForgotState,
//   clearResetState,
//   sideBarToggleState
// } = vendorSlice.actions;
export default vendorSlice.reducer;
