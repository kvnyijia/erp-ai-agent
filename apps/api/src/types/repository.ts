import type {
  Customer,
  CustomerLookupResult,
  Order,
  RevenueSeriesPoint,
  RevenueSummary
} from "@erp/shared";

export interface RepositoryOrderRow {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  status: string;
  totalAmount: number;
  createdAt: Date;
}

export interface RepositoryCustomerRow {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface ErpRepository {
  listOrders(): Promise<Order[]>;
  listCustomers(): Promise<Customer[]>;
  getRecentOrders(limit: number): Promise<Order[]>;
  getCustomerByEmail(email: string): Promise<CustomerLookupResult | null>;
  getRevenueSummary(days: number): Promise<RevenueSummary>;
  getOrdersSince(days: number): Promise<Order[]>;
  getCustomerCountSince(days: number): Promise<number>;
  getDailyRevenueSeries(days: number): Promise<RevenueSeriesPoint[]>;
}

