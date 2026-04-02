import type { ChatMessage } from "@erp/shared";

import { formatCurrency } from "../utils/formatters";
import type { LlmFinalResult, LlmService, LlmTurnResult, ToolDefinition, ToolExecutionResult } from "../types/tooling";

const lastUserMessage = (messages: ChatMessage[]): string =>
  [...messages].reverse().find((message) => message.role === "user")?.content.toLowerCase() ?? "";

export class MockLlmService implements LlmService {
  public readonly mode = "mock" as const;

  public createTurn(input: {
    messages: ChatMessage[];
    tools: ToolDefinition[];
  }): Promise<LlmTurnResult> {
    const userPrompt = lastUserMessage(input.messages);

    if (userPrompt.includes("recent order")) {
      return Promise.resolve({
        assistantMessage: "",
        toolCalls: [
          {
            callId: "mock-call-recent-orders",
            toolName: "getRecentOrders",
            arguments: { limit: 5 }
          }
        ],
        responseContext: [{ type: "mock", intent: "recent-orders" }]
      });
    }

    if (userPrompt.includes("customer") && userPrompt.includes("@")) {
      const email = userPrompt.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];

      if (email) {
        return Promise.resolve({
          assistantMessage: "",
          toolCalls: [
            {
              callId: "mock-call-customer",
              toolName: "getCustomerByEmail",
              arguments: { email }
            }
          ],
          responseContext: [{ type: "mock", intent: "customer-by-email" }]
        });
      }
    }

    if (userPrompt.includes("revenue") || userPrompt.includes("aov")) {
      return Promise.resolve({
        assistantMessage: "",
        toolCalls: [
          {
            callId: "mock-call-revenue",
            toolName: "getRevenueSummary",
            arguments: { days: 30 }
          }
        ],
        responseContext: [{ type: "mock", intent: "revenue-summary" }]
      });
    }

    return Promise.resolve({
      assistantMessage:
        "Mock mode is active. Ask about recent orders, a customer email, or revenue for a tool-calling demo.",
      toolCalls: [],
      responseContext: [{ type: "mock", intent: "direct-answer" }]
    });
  }

  public createFinalResponse(input: {
    messages: ChatMessage[];
    toolResults: ToolExecutionResult[];
    responseContext: unknown[];
    tools: ToolDefinition[];
  }): Promise<LlmFinalResult> {
    const toolResult = input.toolResults[0];

    if (!toolResult) {
      return Promise.resolve({
        assistantMessage: "No tool results were returned."
      });
    }

    if (toolResult.toolName === "getRecentOrders") {
      const orders = toolResult.result as Array<{
        id: string;
        customerName: string;
        status: string;
        totalAmount: number;
      }>;
      const summary =
        orders.length === 0
          ? "No recent orders were found."
          : orders
              .map(
                (order) =>
                  `${order.id.slice(0, 8)} for ${order.customerName} is ${order.status} at ${formatCurrency(order.totalAmount)}`
              )
              .join("; ");

      return Promise.resolve({
        assistantMessage: `I checked the database and found these recent orders: ${summary}.`
      });
    }

    if (toolResult.toolName === "getCustomerByEmail") {
      const customer = toolResult.result as { name: string; email: string; createdAt: string } | null;

      return Promise.resolve({
        assistantMessage: customer
          ? `Customer found: ${customer.name} (${customer.email}), created on ${customer.createdAt.slice(0, 10)}.`
          : "No customer matched that email address."
      });
    }

    if (toolResult.toolName === "getRevenueSummary") {
      const summary = toolResult.result as {
        revenue: number;
        orderCount: number;
        averageOrderValue: number;
      };

      return Promise.resolve({
        assistantMessage: `Revenue over the selected period is ${formatCurrency(summary.revenue)} across ${summary.orderCount} orders. Average order value is ${formatCurrency(summary.averageOrderValue)}.`
      });
    }

    return Promise.resolve({
      assistantMessage: "Mock mode completed the tool call but could not format the response."
    });
  }
}
