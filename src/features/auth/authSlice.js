import { createSlice } from "@reduxjs/toolkit";

const tokenFromStorage = localStorage.getItem("token");

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: [],
    isAuthenticated: false,
    error: null,
    currentUser: null,
    successMessage: null,
  },
  reducers: {
    registerUser: (state, action) => {
      const emailExist = state.users.some((user) => user.email === action.payload.email);
      if (emailExist) {
        state.error = "Email already exist";
        state.successMessage = null;
        return;
      }
      state.users.push(action.payload);
      state.error = null;
      state.successMessage = "Registration successful!";
    },

    loginUser: (state, action) => {
      const { email, password } = action.payload;

      const user = state.users.find((u) => u.email === email && u.password === password);
      if (!user) {
        state.error = "Invalid email or password";
        return;
      }
      state.isAuthenticated = true;
      state.currentUser = user;
      state.error = null;
    },

    logout:(state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
    },

    clearAuthMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    }
  },
});

export const { registerUser,loginUser,logout ,clearAuthMessages } = authSlice.actions;
export default authSlice.reducer;
