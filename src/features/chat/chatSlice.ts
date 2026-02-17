import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { type ChatMessage } from "../../shared/types/chat";
import { streamGeminiResponse } from "./api/geminiApi";
import { nanoid } from "@reduxjs/toolkit";

interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
}

interface ChatState {
  sessions: Record<string, ChatSession>;
  currentSessionId: string;
  loading: boolean;
  temperature: number;
}

const initialSessionId = nanoid();

const initialState: ChatState = {
  sessions: {
    [initialSessionId]: {
      id: initialSessionId,
      title: "New Chat",
      messages: [],
      createdAt: Date.now(),
    },
  },
  currentSessionId: initialSessionId,
  loading: false,
  temperature: 0.7,
};

export const sendMessageStream = createAsyncThunk(
  "chat/sendMessageStream",
  async ({ message, image }: { message: string; image?: string }, { dispatch, getState }) => {
    const state = getState() as { chat: ChatState };
    const sessionId = state.chat.currentSessionId;

    const userMsgId = nanoid();
    dispatch(addMessage({ sessionId, message: { id: userMsgId, role: "user", content: message, image } }));

    const assistantMsgId = nanoid();
    dispatch(addMessage({ sessionId, message: { id: assistantMsgId, role: "assistant", content: "" } }));

    try {
      const stream = await streamGeminiResponse(message, image);
      for await (const chunk of stream) {
        const text = chunk.text();
        dispatch(updateMessage({ sessionId, messageId: assistantMsgId, content: text }));
      }
    } catch {
      dispatch(setError({ sessionId, messageId: assistantMsgId, content: "Error contacting AI." }));
    }
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    createSession(state) {
      const id = nanoid();
      state.sessions[id] = {
        id,
        title: "New Chat",
        messages: [],
        createdAt: Date.now(),
      };
      state.currentSessionId = id;
    },
    switchSession(state, action: PayloadAction<string>) {
      if (state.sessions[action.payload]) {
        state.currentSessionId = action.payload;
      }
    },
    deleteSession(state, action: PayloadAction<string>) {
      const id = action.payload;
      delete state.sessions[id];
      if (state.currentSessionId === id) {
        const remainingIds = Object.keys(state.sessions);
        if (remainingIds.length > 0) {
          state.currentSessionId = remainingIds[0];
        } else {
          const newId = nanoid();
          state.sessions[newId] = {
            id: newId,
            title: "New Chat",
            messages: [],
            createdAt: Date.now(),
          };
          state.currentSessionId = newId;
        }
      }
    },
    addMessage(state, action: PayloadAction<{ sessionId: string; message: ChatMessage }>) {
      const { sessionId, message } = action.payload;
      if (state.sessions[sessionId]) {
        state.sessions[sessionId].messages.push(message);
        
        if (state.sessions[sessionId].messages.length === 1 && message.role === "user") {
          state.sessions[sessionId].title = message.content.slice(0, 30) + (message.content.length > 30 ? "..." : "");
        }
      }
    },
    updateMessage(state, action: PayloadAction<{ sessionId: string; messageId: string; content: string }>) {
      const { sessionId, messageId, content } = action.payload;
      const session = state.sessions[sessionId];
      if (session) {
        const msg = session.messages.find((m) => m.id === messageId);
        if (msg) {
          msg.content += content;
        }
      }
    },
    setError: (state, action: PayloadAction<{ sessionId: string; messageId: string; content: string }>) => {
      const { sessionId, messageId, content } = action.payload;
      const session = state.sessions[sessionId];
      if (session) {
        const msg = session.messages.find((m) => m.id === messageId);
        if (msg) {
          msg.content = content; 
        }
      }
      state.loading = false;
    },
    setTemperature: (state, action: PayloadAction<number>) => {
      state.temperature = action.payload;
    },
    clearChat(state) {
      if (state.sessions[state.currentSessionId]) {
        state.sessions[state.currentSessionId].messages = [];
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessageStream.pending, (state) => {
        state.loading = true;
      })
      .addCase(sendMessageStream.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(sendMessageStream.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { createSession, switchSession, deleteSession, addMessage, updateMessage, setError, setTemperature, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
