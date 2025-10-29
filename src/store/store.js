import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/AuthSlice";

// ✅ Redux store setup
const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
