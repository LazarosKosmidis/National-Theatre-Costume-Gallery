import { configureStore } from "@reduxjs/toolkit";
import loadingReducer from "./loadingSlice";
export default configureStore({
  reducer: {
    percentage: loadingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
