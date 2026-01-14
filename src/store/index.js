import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import userReducer from "../features/users/userSlice";
import authReducer from "../features/auth/authSlice";

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["users", "isAuthenticated", "currentUser"],
};

const persistedAuthReducer = persistReducer(
  authPersistConfig,
  authReducer
);

const usersPersistConfig = {
  key: "users",
  storage,
  whitelist: ["users", "editIndex"],
};

const persistedUserReducer = persistReducer(
  usersPersistConfig,
  userReducer
);

export const store = configureStore({
  reducer: {
    users: persistedUserReducer,
    auth: persistedAuthReducer,
  },
});

export const persistor = persistStore(store);
