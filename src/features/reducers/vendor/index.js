import { createSlice } from "@reduxjs/toolkit";

import { generateKeysAsync, getAllScretKeysAsync, updateProfileImageAsync,
getProfileAsync, updateProfileAsync, changePasswordAsync} from "../../actions/vendor";
const initialState = {
  status: "idle",
  authLoading: false,
  getAllKeys:{},
  generateKeys:{},
  profileData: {},
  updatedProfile:{},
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


      // .addCase(deleteKeyAsync.pending, (state) => {
      //   state.authLoading = true;
      //   state.status = "idle";
      // })
      // .addCase(deleteKeyAsync.fulfilled, (state, action) => {
      //   state.status = "200";
      //   state.authLoading = false;
      //   // state.generateKeys = action.payload;
      // })
      // .addCase(deleteKeyAsync.rejected, (state, action) => {
      //   state.status = "idle";
      //   state.authLoading = false;
      //   state.error = "invalid credential";
      // })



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

      .addCase(updateProfileImageAsync.pending, (state) => {
        state.authLoading = true;
        state.status = "idle";
      })
      .addCase(updateProfileImageAsync.fulfilled, (state, action) => {
        state.status = "200";
      //  state.status = action.payload.status;  Assuming status is in the response
        state.authLoading = false;
      })
      .addCase(updateProfileImageAsync.rejected, (state, action) => {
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
