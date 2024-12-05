import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  imageUpload,
  login,
  register,
  saveTransaction,
  secretKey,
  getUserReports, 
  getReportedIssue, 
  reportDeviceIssue,
  logout,
  forgotPassword,
  resetPassword,
  getPaymentDetails

} from "../../services/auth";

// register

export const registerAsync = createAsyncThunk("auth/register", async (userData) => {
  try {
    // console.log(userData, "valuesvalues")
    const response = await register(userData);
    return response;
  } catch (error) {
    throw error;
  }
});

export const loginAsync= createAsyncThunk("auth/login", async (userData) => {
  try {
    // console.log(userData, "valuesvalues")
    const response = await login(userData);
    return response;
  } catch (error) {
    throw error;
  }
});


export const resetPasswordAsync= createAsyncThunk("auth/reset-password", async (userData) => {
  try {
    // console.log(userData, "valuesvalues")
    const response = await resetPassword(userData);
    return response;
  } catch (error) {
    throw error;
  }
});


export const imageUploadAsync = createAsyncThunk("auth/imageUpload", async (userData) => {
  try {
    console.log(userData, "valuesvalues")
    const response = await imageUpload(userData);
    return response;
  } catch (error) {
    throw error;
  }
});

export const secretKeyAsync = createAsyncThunk("auth/secretKey", async (payload) => {
  try {
    const response = await secretKey(payload);
    return response;
  } catch (error) {
    throw error;
  }
});


export const saveTransactionAsync = createAsyncThunk("auth/saveTransaction", async (payload) => {
  try {
    console.log("jdlkaldkalskjdlaksjd", payload)
    const response = await saveTransaction(payload);
    return response;
  } catch (error) {
    throw error;
  }
});


// Fetch user reports
export const fetchUserReports = createAsyncThunk("auth/fetchUserReports", async () => {
  try {
    const response = await getUserReports();
    return response.data;
  } catch (error) {
    throw error;
  }
});


// Vendor history


export const vendorHistoryAsync = createAsyncThunk("auth/vendorHistory", async () => {
  try {
    const response = await getVendorHistory();
    return response.data;
  } catch (error) {
    throw error;
  }
})





// Fetch detailed report issue
export const fetchReportedIssue = createAsyncThunk("auth/fetchReportedIssue", async (payload) => {
  try {
    const response = await getReportedIssue(payload);
    return response.data;
  } catch (error) {
    throw error;
  }
});

// Report a new device issue
export const reportDeviceIssueAsync = createAsyncThunk("auth/reportDeviceIssue", async (payload) => {
  try {
    const response = await reportDeviceIssue(payload);
    return response;
  } catch (error) {
    throw error;
  }
});


// Logout

export const logoutAsync = createAsyncThunk("auth/logout", async () => {
  try {
    const response = await logout();
    return response.data;
  } catch (error) {
    throw error;
  }
});

//Forgot Password


export const forgotPasswordAsync = createAsyncThunk("auth/forgot-password", async (payload) => {
  try {
    const response = await forgotPassword(payload);
    return response.data;
  } catch (error) {
    throw error;
  }
});

//Reset Password

// export const resetPasswordAsync = createAsyncThunk("auth/reset-password", async (payload) => {
//   try {
//     const response = await resetPassword(payload);
//     return response.data;
//   } catch (error) {
//     throw error;
//   }
// });

export const getPaymentDetailsAsync = createAsyncThunk("payment/getPaymentDetails", async (payload) => {
  try {
    const response = await getPaymentDetails(payload);
    return response.data;
  } catch (error) {
    throw error;
  }
});