"use client";

import { configureStore } from "@reduxjs/toolkit";

import { chatReducer } from "@/features/chat/chatSlice";

export const createStore = () =>
  configureStore({
    reducer: {
      chat: chatReducer
    }
  });

export type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

