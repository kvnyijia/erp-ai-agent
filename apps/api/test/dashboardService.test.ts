import type { Order } from "@erp/shared";
import { describe, expect, it } from "vitest";

import { calculateDashboardMetrics } from "../src/services/dashboardService";

describe("calculateDashboardMetrics", () => {
  it("calculates revenue, order count, customer count, and AOV", () => {
    const orders: Order[] = [
      {
        id: "1",
        customerId: "c1",
        customerName: "A",
        customerEmail: "a@example.com",
        status: "paid",
        totalAmount: 125.5,
        createdAt: new Date("2026-03-01").toISOString()
      },
      {
        id: "2",
        customerId: "c2",
        customerName: "B",
        customerEmail: "b@example.com",
        status: "paid",
        totalAmount: 74.5,
        createdAt: new Date("2026-03-02").toISOString()
      }
    ];

    const metrics = calculateDashboardMetrics(orders, 12);

    expect(metrics).toEqual({
      revenue: 200,
      orderCount: 2,
      customerCount: 12,
      averageOrderValue: 100
    });
  });

  it("handles an empty order set", () => {
    const metrics = calculateDashboardMetrics([], 0);

    expect(metrics.averageOrderValue).toBe(0);
    expect(metrics.revenue).toBe(0);
  });
});
