import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { userType } from "../../types/User";

interface sliceType {
    user: userType | null,
}

const initialState: sliceType = {
    user: null
};

export const usersSlice = createSlice({
  name: "users",
  initialState,
  
  reducers: {

    // saveTasks: (state, action: PayloadAction<Task>) => {
    //   state.tasks = [...state.tasks, action.payload];
    // },

    saveUser: (state, action:PayloadAction<userType>) => {
        state.user = action.payload;
    },

    toogleChangeRole: (state, action:PayloadAction<{id: number}>) => {
        if (state.user?.id === action.payload.id) {
           state.user.role = state.user.role === "manager"? "customer": "manager"
        }
    },
  },
});

export const { saveUser,toogleChangeRole  } = usersSlice.actions;
export default usersSlice.reducer;