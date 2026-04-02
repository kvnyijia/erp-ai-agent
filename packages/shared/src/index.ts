export type NavItemKey =
  | "dashboard"
  | "chat"
  | "products"
  | "orders"
  | "stock"
  | "shipping"
  | "customers"
  | "setting";

export interface Customer {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CustomerLookupResult extends Customer {}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  status: string;
  totalAmount: number;
  createdAt: string;
}

export interface DashboardMetrics {
  revenue: number;
  orderCount: number;
  customerCount: number;
  averageOrderValue: number;
}

export interface RevenueSeriesPoint {
  date: string;
  revenue: number;
}

export interface DashboardResponse {
  rangeDays: number;
  metrics: DashboardMetrics;
  revenueSeries: RevenueSeriesPoint[];
}

export interface OrdersResponse {
  orders: Order[];
}

export interface CustomersResponse {
  customers: Customer[];
}

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
}

export interface ToolExecutionRecord {
  toolName: string;
  arguments: Record<string, unknown>;
  result: unknown;
}

export interface ChatResponse {
  message: ChatMessage;
  mode: "mock" | "real";
  usedTools: ToolExecutionRecord[];
}

export interface RevenueSummary {
  revenue: number;
  orderCount: number;
  averageOrderValue: number;
  fromDate: string;
  toDate: string;
}
