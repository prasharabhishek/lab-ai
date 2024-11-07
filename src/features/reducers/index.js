import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "../reducers/auth";

const rootReducer = combineReducers({
  auth: authSlice,
});

export default rootReducer;
