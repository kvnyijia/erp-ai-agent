import type { ChatMessage, ChatResponse } from "@erp/shared";

import type { LlmService } from "../types/tooling";
import { toolDefinitions } from "../tools/toolDefinitions";
import { ToolExecutor } from "../tools/toolExecutor";

export class ChatOrchestrator {
  public constructor(
    private readonly llmService: LlmService,
    private readonly toolExecutor: ToolExecutor
  ) {}

  public async run(messages: ChatMessage[]): Promise<ChatResponse> {
    const firstTurn = await this.llmService.createTurn({
      messages,
      tools: toolDefinitions
    });

    if (firstTurn.toolCalls.length === 0) {
      return {
        message: {
          id: crypto.randomUUID(),
          role: "assistant",
          content: firstTurn.assistantMessage
        },
        mode: this.llmService.mode,
        usedTools: []
      };
    }

    const toolResults = await Promise.all(
      firstTurn.toolCalls.map((toolCall) => this.toolExecutor.execute(toolCall))
    );

    const finalTurn = await this.llmService.createFinalResponse({
      messages,
      toolResults,
      responseContext: firstTurn.responseContext ?? [],
      tools: toolDefinitions
    });

    return {
      message: {
        id: crypto.randomUUID(),
        role: "assistant",
        content: finalTurn.assistantMessage
      },
      mode: this.llmService.mode,
      usedTools: toolResults.map((toolResult) => ({
        toolName: toolResult.toolName,
        arguments: toolResult.arguments,
        result: toolResult.result
      }))
    };
  }
}

