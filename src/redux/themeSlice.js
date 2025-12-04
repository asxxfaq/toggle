import { createSlice } from "@reduxjs/toolkit";

const initialTheme = (() => {
  const saved = localStorage.getItem("theme");
  return saved ? saved : "light";
})();

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: initialTheme },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
