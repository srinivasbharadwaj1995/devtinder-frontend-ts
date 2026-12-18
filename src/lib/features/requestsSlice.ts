import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { api, getErrorMessage } from "@/lib/api";
import { clearUser, type User } from "./userSlice";

export type ConnectionRequest = {
  _id: string;
  fromUserId: User;
  status: string;
  createdAt: string;
};

type RequestsState = {
  requests: ConnectionRequest[];
  status: "idle" | "loading" | "ready" | "error";
  error: string;
};

const initialState: RequestsState = { requests: [], status: "idle", error: "" };

export const fetchRequests = createAsyncThunk(
  "requests/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<{ data: ConnectionRequest[] }>(
        "/user/requests",
      );
      return response.data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const requestsSlice = createSlice({
  name: "requests",
  initialState,
  reducers: {
    removeRequest: (state, action: PayloadAction<string>) => {
      state.requests = state.requests.filter(
        (request) => request._id !== action.payload,
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRequests.pending, (state) => {
        state.status = "loading";
        state.error = "";
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
        state.status = "ready";
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload as string;
      })
      .addCase(clearUser, () => initialState);
  },
});

export const { removeRequest } = requestsSlice.actions;
export default requestsSlice.reducer;
