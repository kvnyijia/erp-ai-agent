"use client";

import { useState } from "react";

import { submitChatMessage } from "@/features/chat/chatSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export const ChatWorkspace = () => {
  const dispatch = useAppDispatch();
  const { messages, status, error, mode } = useAppSelector((state) => state.chat);
  const [draft, setDraft] = useState("");

  const isLoading = status === "loading";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = draft.trim();
    if (!trimmed || isLoading) {
      return;
    }

    setDraft("");
    void dispatch(submitChatMessage(trimmed));
  };

  return (
    <section className="chat-shell">
      <div className="panel chat-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Assistant</p>
            <h3>ERP copilot chat</h3>
          </div>
          <span className="panel-pill">{mode === "real" ? "Real model" : "Mock-ready"}</span>
        </div>
        <div className="chat-thread" aria-live="polite">
          {messages.length === 0 ? (
            <div className="empty-chat">
              Ask for recent orders, a customer by email, or revenue summary to trigger tools.
            </div>
          ) : (
            messages.map((message) => (
              <article
                key={message.id}
                className={message.role === "user" ? "chat-bubble chat-user" : "chat-bubble chat-assistant"}
              >
                <span className="chat-role">{message.role === "user" ? "You" : "Assistant"}</span>
                <p>{message.content}</p>
              </article>
            ))
          )}
        </div>
        <form className="chat-form" onSubmit={handleSubmit}>
          <input
            aria-label="Message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="chat-input"
            placeholder="Ask about orders, customers, or revenue"
          />
          <button type="submit" className="primary-button" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send"}
          </button>
        </form>
        {error ? <p className="error-text">{error}</p> : null}
      </div>
    </section>
  );
};
