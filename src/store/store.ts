import { configureStore } from "@reduxjs/toolkit";
import apiMiddleware from "./apiMiddleware";

import tasksReducer from "../features/Tasks/slice/tasksSlice";
import authReducer from "../features/auth/slice/authslice";
import referralsReducer from "../features/Referrals/slice/referralSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      tasks: tasksReducer,
      referrals: referralsReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(apiMiddleware),
  });
};

let storeInstance: ReturnType<typeof makeStore> | null = null;

export const setStore = (store: ReturnType<typeof makeStore>) => {
  storeInstance = store;
};

export const getStore = () => {
  if (!storeInstance) {
    throw new Error(
      "Store has not been initialized. Please call setStore first."
    );
  }
  return storeInstance;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
