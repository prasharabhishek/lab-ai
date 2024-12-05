import { createSlice } from "@reduxjs/toolkit";
import {
  imageUploadAsync,
  loginAsync,
  registerAsync,
  saveTransactionAsync,
  secretKeyAsync,
  fetchUserReports,
  fetchReportedIssue,
  reportDeviceIssueAsync,
  logoutAsync, 
  forgotPasswordAsync,
  resetPasswordAsync,
  getPaymentDetailsAsync,

} from "../../actions/auth";
const initialState = {
  status: "idle",
  authLoading: false,
  register: {},
  stripeKey: {},
  saveTransactions: {},
  login: {},
  tableData: [],
  selectedReport: null,
  paymentDetails:{},
  resetPassword:{}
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
        state.authLoading = true;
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

      .addCase(logoutAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(logoutAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })


      // Fetch user reports
      .addCase(fetchUserReports.pending, (state) => {
        state.authLoading = true;
        state.error = null;
      })
      .addCase(fetchUserReports.fulfilled, (state, action) => {
        state.authLoading = false;
        state.tableData = action.payload.data;
      })
      .addCase(fetchUserReports.rejected, (state, action) => {
        state.authLoading = false;
        state.error = action.error.message;
      })


      // Fetch detailed report
      .addCase(fetchReportedIssue.pending, (state) => {
        state.authLoading = true;
        state.error = null;
      })


      // In your Redux slice
      .addCase(fetchReportedIssue.fulfilled, (state, action) => {
        state.authLoading = false;

        // Ensure you're storing both 'data' and 'device_data' from the payload
        state.selectedReport = {
          userDetails: action.payload.data,
          deviceData: action.payload.device_data,
        };
      })

      .addCase(fetchReportedIssue.rejected, (state, action) => {
        state.authLoading = false;
        state.error = action.error.message;
      })

      // Report device issue
      .addCase(reportDeviceIssueAsync.pending, (state) => {
        state.authLoading = true;
        state.error = null;
      })
      .addCase(reportDeviceIssueAsync.fulfilled, (state) => {
        state.authLoading = false;
        // state.successMessage = action.payload?.message; 
      })
      .addCase(reportDeviceIssueAsync.rejected, (state, action) => {
        state.authLoading = false;
        state.error = action.error.message;
      })


      // Forgot password
      .addCase(forgotPasswordAsync.pending, (state) => {
        state.authLoading = true;
        state.error = null;
      })
      .addCase(forgotPasswordAsync.fulfilled, (state, action) => {
        state.authLoading = false;
        state.forgotPassword = action.payload;
      })
      .addCase(forgotPasswordAsync.rejected, (state, action) => {
        state.authLoading = false;
        state.error = action.error.message;
      })

      // Reset password
      .addCase(resetPasswordAsync.pending, (state) => {
        state.authLoading = true;
        state.error = null;
      })
      .addCase(resetPasswordAsync.fulfilled, (state, action) => {
        state.authLoading = false;
        state.resetPassword = action.payload;
      })
      .addCase(resetPasswordAsync.rejected, (state, action) => {
        state.authLoading = false;
        state.error = action.error.message;
      })

      .addCase(getPaymentDetailsAsync.pending, (state) => {
        state.authLoading = true;
        state.error = null;
      })
      .addCase(getPaymentDetailsAsync.fulfilled, (state, action) => {
        state.authLoading = false;
        state.paymentDetails = action.payload;
      })
      .addCase(getPaymentDetailsAsync.rejected, (state, action) => {
        state.authLoading = false;
        state.error = action.error.message;
      })

  },
}
)


export const {
  clearloginState,
  clearForgotState,
  clearResetState,
  sideBarToggleState
} = authSlice.actions;
export default authSlice.reducer;
