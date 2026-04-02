import type { DashboardMetrics, DashboardResponse, Order } from "@erp/shared";

import type { ErpRepository } from "../types/repository";

export const calculateDashboardMetrics = (
  orders: Order[],
  customerCount: number
): DashboardMetrics => {
  const revenue = orders.reduce((total, order) => total + order.totalAmount, 0);
  const orderCount = orders.length;

  return {
    revenue,
    orderCount,
    customerCount,
    averageOrderValue: orderCount === 0 ? 0 : revenue / orderCount
  };
};

export class DashboardService {
  public constructor(private readonly repository: ErpRepository) {}

  public async getDashboard(rangeDays = 30): Promise<DashboardResponse> {
    const [orders, customerCount, revenueSeries] = await Promise.all([
      this.repository.getOrdersSince(rangeDays),
      this.repository.getCustomerCountSince(rangeDays),
      this.repository.getDailyRevenueSeries(rangeDays)
    ]);

    return {
      rangeDays,
      metrics: calculateDashboardMetrics(orders, customerCount),
      revenueSeries
    };
  }
}

