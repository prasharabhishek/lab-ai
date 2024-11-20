import { createAsyncThunk } from "@reduxjs/toolkit";
import { generateKeys, getAllScretKeys } from "../../services/vendor";



export const getAllScretKeysAsync = createAsyncThunk("vendor/getAllScretKeys", async (userData) => {
  try {
    console.log(userData, "kjdlkajldkjkljdl");

    const response = await getAllScretKeys(userData);
    return response;
  } catch (error) {
    throw error;
  }
});

export const generateKeysAsync = createAsyncThunk("vendor/generateKeys", async ({formData,config}) => {
  try {
    console.log(formData, config, "osjdoajdaosjdosjd");
    const response = await generateKeys({formData, config});
    return response;
  } catch (error) {
    throw error;
  }
});

