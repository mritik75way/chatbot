import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "../features/chat/chatSlice";
import { geminiApi } from "../features/chat/api/geminiApi";

export const store = configureStore({
  reducer: {
    chat: chatReducer,
    [geminiApi.reducerPath]: geminiApi.reducer,
  },
  middleware: (gDM) => gDM().concat(geminiApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
