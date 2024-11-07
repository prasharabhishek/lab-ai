import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  imageUpload,
  login,
  register,
  saveTransaction,
  secretKey,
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