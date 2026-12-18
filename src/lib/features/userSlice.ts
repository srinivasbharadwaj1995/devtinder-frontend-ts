import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { api } from "@/lib/api";

export type User = {
  _id: string;
  firstName: string;
  lastName: string;
  email?: string;
  profileImage?: string;
  about?: string;
  skills?: string[];
  age?: number;
  gender?: string;
  location?: string;
};

type UserState = {
  user: User | null;
  // "loading" until we know whether someone is logged in
  status: "loading" | "ready";
};

const initialState: UserState = { user: null, status: "loading" };

export const fetchCurrentUser = createAsyncThunk(
  "user/fetchCurrent",
  async () => {
    try {
      const response = await api.get<{ user: User }>("/user/profile");
      return response.data.user;
    } catch {
      return null;
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.status = "ready";
    },
    clearUser: (state) => {
      state.user = null;
      state.status = "ready";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
      state.user = action.payload;
      state.status = "ready";
    });
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
