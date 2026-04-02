import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { describe, expect, it, vi } from "vitest";

import { ChatWorkspace } from "@/components/ChatWorkspace";
import { createStore } from "@/store/store";

describe("ChatWorkspace", () => {
  it("submits a message and renders the assistant response", async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          mode: "mock",
          usedTools: [],
          message: {
            id: "assistant-1",
            role: "assistant",
            content: "Tool run complete."
          }
        })
      })
    );

    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("crypto", { randomUUID: () => "user-message-id" });

    render(
      <Provider store={createStore()}>
        <ChatWorkspace />
      </Provider>
    );

    await userEvent.type(screen.getByLabelText("Message"), "Show recent orders");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("Show recent orders")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText("Tool run complete.")).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
