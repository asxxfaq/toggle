import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

// persist theme
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("theme", state.theme.mode);
});
