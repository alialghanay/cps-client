import { configureStore, combineReducers } from "@reduxjs/toolkit";
import userSlice from "./features/user/slice";
import uiSlice from "./features/ui/slice";
import managementSlice from "./features/management/slice";

const isDev = process.env.NODE_ENV === "development";

const rootReducer = combineReducers({
  ui: uiSlice,
  user: userSlice,
  management: managementSlice,
});

const store = configureStore({
  reducer: rootReducer,
  devTools: isDev,
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
