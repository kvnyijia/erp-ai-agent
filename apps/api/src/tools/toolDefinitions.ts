import type { ToolDefinition } from "../types/tooling";

export const toolDefinitions: ToolDefinition[] = [
  {
    name: "getRecentOrders",
    description: "Fetch the most recent ERP orders from Postgres.",
    parameters: {
      type: "object",
      properties: {
        limit: {
          type: "integer",
          description: "Maximum number of orders to return.",
          minimum: 1,
          maximum: 10,
          default: 5
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "getCustomerByEmail",
    description: "Look up a customer by email address.",
    parameters: {
      type: "object",
      properties: {
        email: {
          type: "string",
          description: "Customer email address."
        }
      },
      required: ["email"],
      additionalProperties: false
    }
  },
  {
    name: "getRevenueSummary",
    description: "Summarize ERP revenue over a number of recent days.",
    parameters: {
      type: "object",
      properties: {
        days: {
          type: "integer",
          description: "Rolling lookback window in days.",
          minimum: 1,
          maximum: 90,
          default: 30
        }
      },
      additionalProperties: false
    }
  }
];

