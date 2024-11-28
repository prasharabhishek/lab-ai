import { createAsyncThunk } from "@reduxjs/toolkit";
import { generateKeys, getAllScretKeys, getProfile, 
  updateProfile, changePassword, uploadImage, deleteKey
 } from "../../services/vendor";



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


export const deleteKeyAsync = createAsyncThunk("vendor/deleteKey", async (id) => {
  try {
    const response = await deleteKey(id);
    return response;
  } catch (error) {
    throw error;
  }
});



export const getProfileAsync = createAsyncThunk("vendor/getProfile", async () => {
  try {
    const response = await getProfile();
    return response.data;
  } catch (error) {
    throw error;
  }
});


export const updateProfileAsync = createAsyncThunk("vendor/updateProfile", async (payload) => {
  try {
    const response = await updateProfile(payload);
    return response;
  } catch (error) {
    throw error;
  }
});

export const changePasswordAsync = createAsyncThunk("vendor/changePassword", async (payload) => {
  try {
    console.log("payload",payload)
    const response = await changePassword(payload);
    return response;
  } catch (error) {
    throw error;
  }
});

export const uploadImageAsync = createAsyncThunk("vendor/uploadImage", async (payload) => {
  try {
    const response = await uploadImage(payload);
    return response;
  } catch (error) {
    throw error;
  }
});

// export const updateProfileImageAsync = createAsyncThunk("vendor/updateProfileImage", async (payload) => {
//   try {
//     const response = await updateProfileImage(payload);
//     return response;
//   } catch (error) {
//     throw error;
//   }
// });

