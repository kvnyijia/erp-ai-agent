import { z } from "zod";

import type { ErpRepository } from "../types/repository";
import type { ToolCallRequest, ToolExecutionResult } from "../types/tooling";

const recentOrdersSchema = z.object({
  limit: z.number().int().min(1).max(10).default(5)
});

const customerByEmailSchema = z.object({
  email: z.string().email()
});

const revenueSummarySchema = z.object({
  days: z.number().int().min(1).max(90).default(30)
});

export class ToolExecutor {
  public constructor(private readonly repository: ErpRepository) {}

  public async execute(toolCall: ToolCallRequest): Promise<ToolExecutionResult> {
    switch (toolCall.toolName) {
      case "getRecentOrders": {
        const args = recentOrdersSchema.parse(toolCall.arguments);
        const result = await this.repository.getRecentOrders(args.limit);
        return {
          callId: toolCall.callId,
          toolName: toolCall.toolName,
          arguments: args,
          result
        };
      }
      case "getCustomerByEmail": {
        const args = customerByEmailSchema.parse(toolCall.arguments);
        const result = await this.repository.getCustomerByEmail(args.email);
        return {
          callId: toolCall.callId,
          toolName: toolCall.toolName,
          arguments: args,
          result
        };
      }
      case "getRevenueSummary": {
        const args = revenueSummarySchema.parse(toolCall.arguments);
        const result = await this.repository.getRevenueSummary(args.days);
        return {
          callId: toolCall.callId,
          toolName: toolCall.toolName,
          arguments: args,
          result
        };
      }
      default:
        throw new Error(`Unsupported tool: ${toolCall.toolName}`);
    }
  }
}

