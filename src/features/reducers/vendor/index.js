import { createSlice } from "@reduxjs/toolkit";

import { generateKeysAsync, getAllScretKeysAsync, uploadImageAsync,
getProfileAsync, updateProfileAsync, changePasswordAsync, deleteKeyAsync, getVendorHistoryAsync,
deviceBreakdownAsync, fetchUserAnalyticsAsync } from "../../actions/vendor";
const initialState = {
  status: "idle",
  authLoading: false,
  getAllKeys:{},
  generateKeys:{},
  profileData: {},
  updatedProfile:{},
  assets:{},
  vendorHistory: [],
  deviceBreakdown:{},
  userAnalyticsData:{},
};

export const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    clearloginState: (state) => {
      // state.login = {};
      // state.register = {};
      // state.changePassword = {}
    },
    setAvatar(state, action) {
      state.avatar = action.payload;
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


      .addCase(deleteKeyAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
        state.error = null;
      })
      .addCase(deleteKeyAsync.fulfilled, (state, action) => {
        state.authLoading = false;
        state.status = "200";
        // Optionally handle successful deletion logic here
      })
      .addCase(deleteKeyAsync.rejected, (state, action) => {
        state.authLoading = false;
        state.status = "error";
        state.error = action.payload;
      })



      .addCase(getProfileAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(getProfileAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.profileData = action.payload;
      })
      .addCase(getProfileAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(updateProfileAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(updateProfileAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.updatedProfile = action.payload;
      })
      .addCase(updateProfileAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })


      .addCase(changePasswordAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(changePasswordAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
      })
      .addCase(changePasswordAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(uploadImageAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadImageAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.assets = action.payload; // Update avatar with new URL
      })
      .addCase(uploadImageAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(getVendorHistoryAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(getVendorHistoryAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        console.log(action.payload, "action.payload");
        state.vendorHistory = action.payload;
      })
      .addCase(getVendorHistoryAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })

      .addCase(deviceBreakdownAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(deviceBreakdownAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.deviceBreakdown = action.payload;
      })
      .addCase(deviceBreakdownAsync.rejected, (state, action) => {
        state.status = "idle";
        state.authLoading = false;
        state.error = "invalid credential";
      })


      .addCase(fetchUserAnalyticsAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(fetchUserAnalyticsAsync.fulfilled, (state, action) => {
        state.status = "200";
        state.authLoading = false;
        state.userAnalyticsData = action.payload;
      })
      .addCase(fetchUserAnalyticsAsync.rejected, (state, action) => {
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
