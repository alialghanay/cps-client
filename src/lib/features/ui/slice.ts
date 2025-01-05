import { createSlice } from "@reduxjs/toolkit";

interface IUi {
  search: string | null;
}
const initialState = {
  search: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    clearSearch: (state) => {
      state.search = null;
    },
  },
});

export const { setSearch } = uiSlice.actions;
export default uiSlice.reducer;
