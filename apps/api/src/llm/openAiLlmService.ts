import OpenAI from "openai";
import type { ChatMessage } from "@erp/shared";
import type {
  EasyInputMessage,
  FunctionTool,
  ResponseCreateParamsNonStreaming,
  ResponseFunctionToolCall,
  ResponseInputItem
} from "openai/resources/responses/responses";

import { env } from "../config/env";
import type {
  LlmFinalResult,
  LlmService,
  LlmTurnResult,
  ToolDefinition,
  ToolExecutionResult
} from "../types/tooling";

const SYSTEM_PROMPT = `
You are an ERP assistant for an MVP demo application.
Answer clearly and concisely.
When the user asks about orders, customers, revenue, or business metrics that require live data, call the available tools instead of guessing.
After tool results are provided, write a direct final answer for the end user.
`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isFunctionCall = (value: unknown): value is ResponseFunctionToolCall =>
  isRecord(value) &&
  value.type === "function_call" &&
  typeof value.id === "string" &&
  typeof value.call_id === "string" &&
  typeof value.name === "string" &&
  typeof value.arguments === "string";

const getOutputText = (value: unknown): string => {
  if (!isRecord(value)) {
    return "";
  }

  const maybeOutputText = value.output_text;
  return typeof maybeOutputText === "string" ? maybeOutputText : "";
};

const mapTools = (tools: ToolDefinition[]): FunctionTool[] =>
  tools.map((tool) => ({
    type: "function",
    name: tool.name,
    description: tool.description,
    parameters: tool.parameters,
    strict: true
  }));

const toInputMessages = (messages: ChatMessage[]): EasyInputMessage[] => [
  {
    type: "message",
    role: "system",
    content: SYSTEM_PROMPT
  },
  ...messages.map((message) => ({
    type: "message" as const,
    role: message.role,
    content: message.content
  }))
];

const parseArguments = (argumentsText: string): Record<string, unknown> => {
  const parsed = JSON.parse(argumentsText) as unknown;
  return isRecord(parsed) ? parsed : {};
};

export class OpenAiLlmService implements LlmService {
  public readonly mode = "real" as const;
  private readonly client: OpenAI;

  public constructor() {
    if (!env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is required when LLM_MODE=real");
    }

    this.client = new OpenAI({
      apiKey: env.OPENAI_API_KEY
    });
  }

  public async createTurn(input: {
    messages: ChatMessage[];
    tools: ToolDefinition[];
  }): Promise<LlmTurnResult> {
    const request: ResponseCreateParamsNonStreaming = {
      model: env.OPENAI_MODEL,
      input: toInputMessages(input.messages),
      tools: mapTools(input.tools)
    };
    const response = await this.client.responses.create(request);

    const responseContext = Array.isArray(response.output) ? response.output : [];
    const toolCalls = responseContext
      .filter(isFunctionCall)
      .map((toolCall) => ({
        callId: toolCall.call_id,
        toolName: toolCall.name,
        arguments: parseArguments(toolCall.arguments)
      }));

    return {
      assistantMessage: getOutputText(response),
      toolCalls,
      responseContext
    };
  }

  public async createFinalResponse(input: {
    messages: ChatMessage[];
    toolResults: ToolExecutionResult[];
    responseContext: unknown[];
    tools: ToolDefinition[];
  }): Promise<LlmFinalResult> {
    const responseContextItems = input.responseContext as ResponseInputItem[];
    const request: ResponseCreateParamsNonStreaming = {
      model: env.OPENAI_MODEL,
      input: [
        ...toInputMessages(input.messages),
        ...responseContextItems,
        ...input.toolResults.map((toolResult) => ({
          type: "function_call_output" as const,
          call_id: toolResult.callId,
          output: JSON.stringify(toolResult.result)
        }))
      ],
      tools: mapTools(input.tools)
    };
    const response = await this.client.responses.create(request);

    return {
      assistantMessage: getOutputText(response)
    };
  }
}
