import { configureStore } from "@reduxjs/toolkit";

import authReducer, { hydrateAuth } from "./authSlice";
import { readStoredAuth, persistStoredAuth, clearStoredAuth } from "../utils/auth-storage";

const storedAuth = typeof window !== "undefined" ? readStoredAuth() : { token: null, user: null };

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  preloadedState: {
    auth: storedAuth,
  },
});

store.dispatch(hydrateAuth(storedAuth));

let lastToken = storedAuth.token;
let lastUser = storedAuth.user;

store.subscribe(() => {
  const currentAuth = store.getState().auth;

  if (currentAuth.token === lastToken && currentAuth.user === lastUser) {
    return;
  }

  lastToken = currentAuth.token;
  lastUser = currentAuth.user;

  if (currentAuth.token && currentAuth.user) {
    persistStoredAuth(currentAuth.token, currentAuth.user);
  } else {
    clearStoredAuth();
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

