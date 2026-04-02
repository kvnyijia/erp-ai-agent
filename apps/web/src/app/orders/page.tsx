"use client";

import type { Order } from "@erp/shared";
import { useEffect, useState } from "react";

import { DataTable } from "@/components/DataTable";
import { PageHeader } from "@/components/PageHeader";
import { fetchOrders } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchOrders();
        setOrders(response.orders);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Failed to load orders");
      }
    };

    void load();
  }, []);

  return (
    <div className="page-stack">
      <PageHeader
        title="Orders"
        description="Recent transactional activity from the ERP database."
      />
      {error ? <p className="error-text">{error}</p> : null}
      <DataTable
        rows={orders}
        emptyState="No orders found."
        columns={[
          { key: "id", header: "Order ID" },
          { key: "customerName", header: "Customer" },
          { key: "status", header: "Status" },
          { key: "totalAmount", header: "Total", render: (value) => formatCurrency(Number(value)) },
          { key: "createdAt", header: "Created", render: (value) => formatDate(String(value)) }
        ]}
      />
    </div>
  );
}

