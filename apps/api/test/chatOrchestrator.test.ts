import type { ChatMessage } from "@erp/shared";
import { describe, expect, it, vi } from "vitest";

import type { LlmService } from "../src/types/tooling";
import { ChatOrchestrator } from "../src/services/chatOrchestrator";
import { ToolExecutor } from "../src/tools/toolExecutor";

const messages: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    content: "Show me the recent orders"
  }
];

describe("ChatOrchestrator", () => {
  it("returns a direct assistant response when no tools are needed", async () => {
    const createTurn = vi.fn(() => Promise.resolve({
      assistantMessage: "Direct answer",
      toolCalls: [],
      responseContext: []
    }));
    const createFinalResponse = vi.fn(() => Promise.resolve({
      assistantMessage: "Unused"
    }));

    const llmService: LlmService = {
      mode: "mock",
      createTurn,
      createFinalResponse
    };

    const execute = vi.fn();
    const toolExecutor = {
      execute
    } as unknown as ToolExecutor;

    const orchestrator = new ChatOrchestrator(llmService, toolExecutor);
    const result = await orchestrator.run(messages);

    expect(result.message.content).toBe("Direct answer");
    expect(result.usedTools).toEqual([]);
    expect(execute).not.toHaveBeenCalled();
  });

  it("executes tools and requests a final assistant answer", async () => {
    const createTurn = vi.fn(() => Promise.resolve({
      assistantMessage: "",
      toolCalls: [
        {
          callId: "call-1",
          toolName: "getRecentOrders",
          arguments: { limit: 2 }
        }
      ],
      responseContext: [{ type: "function_call" }]
    }));
    const createFinalResponse = vi.fn(({ toolResults }: Parameters<LlmService["createFinalResponse"]>[0]) => Promise.resolve({
      assistantMessage: `Used ${toolResults[0]?.toolName}`
    }));

    const llmService: LlmService = {
      mode: "mock",
      createTurn,
      createFinalResponse
    };

    const execute = vi.fn(() => Promise.resolve({
        callId: "call-1",
        toolName: "getRecentOrders",
        arguments: { limit: 2 },
        result: [{ id: "order-1" }]
      }));
    const toolExecutor = {
      execute
    } as unknown as ToolExecutor;

    const orchestrator = new ChatOrchestrator(llmService, toolExecutor);
    const result = await orchestrator.run(messages);

    expect(execute).toHaveBeenCalledTimes(1);
    expect(createFinalResponse).toHaveBeenCalledTimes(1);
    expect(result.message.content).toBe("Used getRecentOrders");
    expect(result.usedTools).toHaveLength(1);
  });
});
