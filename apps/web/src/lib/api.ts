import type {
  ChatRequest,
  ChatResponse,
  CustomersResponse,
  DashboardResponse,
  OrdersResponse
} from "@erp/shared";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
};

export const fetchDashboard = (): Promise<DashboardResponse> => request("/api/dashboard");

export const fetchOrders = (): Promise<OrdersResponse> => request("/api/orders");

export const fetchCustomers = (): Promise<CustomersResponse> => request("/api/customers");

export const sendChat = (payload: ChatRequest): Promise<ChatResponse> =>
  request("/api/chat", {
    method: "POST",
    body: JSON.stringify(payload)
  });

