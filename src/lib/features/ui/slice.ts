import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { UiState } from "state";

const initialState: UiState = {
  search: undefined,
  isDialogOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    clearSearch: (state) => {
      state.search = undefined;
    },
    openDialog: (state) => {
      state.isDialogOpen = true;
    },
    closeDialog: (state) => {
      state.isDialogOpen = false;
    },
  },
});

export const { setSearch, openDialog, closeDialog } = uiSlice.actions;
export default uiSlice.reducer;
