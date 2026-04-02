"use client";

import type { ChatMessage, ChatResponse } from "@erp/shared";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { sendChat } from "@/lib/api";
import type { RootState } from "@/store/store";

export interface ChatState {
  messages: ChatMessage[];
  status: "idle" | "loading" | "failed";
  error: string | null;
  mode: "mock" | "real" | null;
}

const initialState: ChatState = {
  messages: [],
  status: "idle",
  error: null,
  mode: null
};

export const submitChatMessage = createAsyncThunk<
  ChatResponse,
  string,
  { state: RootState }
>("chat/submitMessage", async (content, thunkApi) => {
  const state = thunkApi.getState();
  const nextMessages = [
    ...state.chat.messages,
    {
      id: crypto.randomUUID(),
      role: "user" as const,
      content
    }
  ];

  return sendChat({
    messages: nextMessages
  });
});

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(submitChatMessage.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.messages.push({
          id: action.meta.requestId,
          role: "user",
          content: action.meta.arg
        });
      })
      .addCase(submitChatMessage.fulfilled, (state, action) => {
        state.status = "idle";
        state.mode = action.payload.mode;
        state.messages.push(action.payload.message);
      })
      .addCase(submitChatMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unable to send message";
      });
  }
});

export const chatReducer = chatSlice.reducer;
