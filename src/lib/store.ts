import { configureStore } from "@reduxjs/toolkit";
import feedReducer from "./features/feedSlice";
import requestsReducer from "./features/requestsSlice";
import userReducer from "./features/userSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      user: userReducer,
      feed: feedReducer,
      requests: requestsReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
