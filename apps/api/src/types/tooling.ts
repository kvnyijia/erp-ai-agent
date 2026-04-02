import type { ChatMessage } from "@erp/shared";

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

export interface ToolCallRequest {
  callId: string;
  toolName: string;
  arguments: Record<string, unknown>;
}

export interface ToolExecutionResult {
  callId: string;
  toolName: string;
  arguments: Record<string, unknown>;
  result: unknown;
}

export interface LlmTurnResult {
  assistantMessage: string;
  toolCalls: ToolCallRequest[];
  responseContext?: unknown[];
}

export interface LlmFinalResult {
  assistantMessage: string;
}

export interface LlmService {
  readonly mode: "mock" | "real";
  createTurn(input: {
    messages: ChatMessage[];
    tools: ToolDefinition[];
  }): Promise<LlmTurnResult>;
  createFinalResponse(input: {
    messages: ChatMessage[];
    toolResults: ToolExecutionResult[];
    responseContext: unknown[];
    tools: ToolDefinition[];
  }): Promise<LlmFinalResult>;
}

