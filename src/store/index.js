import { configureStore } from "@reduxjs/toolkit";
import dashReducer from "./dash/dashSlice";
import langReducer from "./dash/langSlice";

const store = configureStore({
  reducer: {
    dash: dashReducer,
    lang: langReducer,
  },
});

export default store;
