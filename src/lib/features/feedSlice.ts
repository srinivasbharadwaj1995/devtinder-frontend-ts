import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { api, getErrorMessage } from "@/lib/api";
import { clearUser, type User } from "./userSlice";

type FeedState = {
  users: User[];
  status: "idle" | "loading" | "ready" | "error";
  error: string;
  // True when the backend had nobody new to show
  isEmpty: boolean;
};

const initialState: FeedState = {
  users: [],
  status: "idle",
  error: "",
  isEmpty: false,
};

export const fetchFeed = createAsyncThunk(
  "feed/fetch",
  async (_, { rejectWithValue }) => {
    try {
      // Always page 1: people you swipe on drop out, so new ones move up
      const response = await api.get<{ data: User[] }>("/user/feed", {
        params: { page: 1, limit: 10 },
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const feedSlice = createSlice({
  name: "feed",
  initialState,
  reducers: {
    removeFromFeed: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((user) => user._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => {
        state.status = "loading";
        state.error = "";
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.users = action.payload;
        state.status = "ready";
        state.isEmpty = action.payload.length === 0;
      })
      .addCase(fetchFeed.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload as string;
      })
      // Don't show the last person's feed to the next one who logs in
      .addCase(clearUser, () => initialState);
  },
});

export const { removeFromFeed } = feedSlice.actions;
export default feedSlice.reducer;
