import { configureStore } from '@reduxjs/toolkit'
import userSlice from '../features/users/userSlice.js'
import authReducer from "../features/auth/authSlice.js"

export const store = configureStore({
  reducer: {
    users: userSlice,
    auth: authReducer,

  },
})