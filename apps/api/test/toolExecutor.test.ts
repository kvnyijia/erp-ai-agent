import type { CustomerLookupResult, Order } from "@erp/shared";
import { describe, expect, it, vi } from "vitest";

import type { ErpRepository } from "../src/types/repository";
import { ToolExecutor } from "../src/tools/toolExecutor";

const sampleOrder = (id: string): Order => ({
  id,
  customerId: "customer-1",
  customerName: "Demo Customer",
  customerEmail: "demo@example.com",
  status: "paid",
  totalAmount: 100,
  createdAt: new Date("2026-03-01").toISOString()
});

const sampleCustomer = (email: string): CustomerLookupResult => ({
  id: "customer-1",
  name: "Demo Customer",
  email,
  createdAt: new Date("2026-03-01").toISOString()
});

const getRecentOrders = vi.fn((limit: number) => Promise.resolve([sampleOrder(`order-${limit}`)]));
const getCustomerByEmail = vi.fn((email: string) => Promise.resolve(sampleCustomer(email)));
const getRevenueSummary = vi.fn((days: number) =>
  Promise.resolve({
    revenue: 4200,
    orderCount: 14,
    averageOrderValue: 300,
    fromDate: `-${days}`,
    toDate: "now"
  })
);

const repository: ErpRepository = {
  listOrders: vi.fn(),
  listCustomers: vi.fn(),
  getRecentOrders,
  getCustomerByEmail,
  getRevenueSummary,
  getOrdersSince: vi.fn(),
  getCustomerCountSince: vi.fn(),
  getDailyRevenueSeries: vi.fn()
};

describe("ToolExecutor", () => {
  it("executes the recent orders tool", async () => {
    const executor = new ToolExecutor(repository);

    const result = await executor.execute({
      callId: "call-1",
      toolName: "getRecentOrders",
      arguments: { limit: 3 }
    });

    expect(getRecentOrders).toHaveBeenCalledWith(3);
    expect(result.result).toEqual([sampleOrder("order-3")]);
  });

  it("executes the customer lookup tool", async () => {
    const executor = new ToolExecutor(repository);

    const result = await executor.execute({
      callId: "call-2",
      toolName: "getCustomerByEmail",
      arguments: { email: "demo@example.com" }
    });

    expect(getCustomerByEmail).toHaveBeenCalledWith("demo@example.com");
    expect(result.toolName).toBe("getCustomerByEmail");
  });

  it("executes the revenue summary tool", async () => {
    const executor = new ToolExecutor(repository);

    const result = await executor.execute({
      callId: "call-3",
      toolName: "getRevenueSummary",
      arguments: { days: 30 }
    });

    expect(getRevenueSummary).toHaveBeenCalledWith(30);
    expect(result.result).toMatchObject({ revenue: 4200, averageOrderValue: 300 });
  });
});
