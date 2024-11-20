import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "../reducers/auth";
import  vendorSlice  from "../reducers/vendor";

const rootReducer = combineReducers({
  auth: authSlice,
  vendor:vendorSlice
});

export default rootReducer;
