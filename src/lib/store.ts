import { configureStore, combineReducers } from "@reduxjs/toolkit";
import uiSlice from "./features/ui/slice";
import userSlice from "./features/user/slice";
import managementSlice from "./features/management/slice";
import fileSlice from "./features/file/slice";
import analysisSlice from "./features/analysis/slice";

const isDev = process.env.NODE_ENV === "development";

const rootReducer = combineReducers({
  ui: uiSlice,
  user: userSlice,
  management: managementSlice,
  file: fileSlice,
  analysis: analysisSlice,
});

const store = configureStore({
  reducer: rootReducer,
  devTools: isDev,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore `Blob` in `GetGeneratePdf`
        ignoredActions: ["file/GetGeneratePdf/fulfilled"],
      },
    }),
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
