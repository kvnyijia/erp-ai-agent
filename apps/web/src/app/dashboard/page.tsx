"use client";

import type { DashboardResponse } from "@erp/shared";
import { useEffect, useState } from "react";

import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { RevenueLineChart } from "@/components/RevenueLineChart";
import { fetchDashboard } from "@/lib/api";
import { formatCurrency } from "@/lib/format";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchDashboard();
        setDashboard(response);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Failed to load dashboard");
      }
    };

    void load();
  }, []);

  return (
    <div className="page-stack">
      <PageHeader
        title="Dashboard"
        description="Thirty-day performance, top-line metrics, and daily revenue movement."
      />
      {error ? <p className="error-text">{error}</p> : null}
      <section className="metrics-grid">
        <MetricCard
          label="Revenue"
          value={formatCurrency(dashboard?.metrics.revenue ?? 0)}
        />
        <MetricCard label="Orders" value={String(dashboard?.metrics.orderCount ?? 0)} />
        <MetricCard label="Customers" value={String(dashboard?.metrics.customerCount ?? 0)} />
        <MetricCard
          label="AOV"
          value={formatCurrency(dashboard?.metrics.averageOrderValue ?? 0)}
        />
      </section>
      <RevenueLineChart data={dashboard?.revenueSeries ?? []} />
    </div>
  );
}

