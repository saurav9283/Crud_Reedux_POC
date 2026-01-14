import { createSlice } from "@reduxjs/toolkit";
import { loadUsers, saveUsers } from "../../services/userService";

const initialState = {
    users: loadUsers(),
    editIndex: null,
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.users.push(action.payload);
            saveUsers(state.users);
        },
        updateUser: (state, action) => {
            state.users[state.editIndex] = action.payload;
            state.editIndex = null;
            saveUsers(state.users);
        },
        deleteUser: (state, action) => {
            state.users.splice(action.payload, 1);
            saveUsers(state.users);
        },
        setEditIndex: (state, action) => {
            state.editIndex = action.payload;
        }
    }
});

export const {
    addUser,
    updateUser,
    deleteUser,
    setEditIndex,
} = userSlice.actions;

export default userSlice.reducer;