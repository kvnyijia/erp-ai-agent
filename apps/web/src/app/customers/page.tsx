"use client";

import type { Customer } from "@erp/shared";
import { useEffect, useState } from "react";

import { DataTable } from "@/components/DataTable";
import { PageHeader } from "@/components/PageHeader";
import { fetchCustomers } from "@/lib/api";
import { formatDate } from "@/lib/format";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchCustomers();
        setCustomers(response.customers);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Failed to load customers");
      }
    };

    void load();
  }, []);

  return (
    <div className="page-stack">
      <PageHeader
        title="Customers"
        description="Customer records loaded directly from Postgres."
      />
      {error ? <p className="error-text">{error}</p> : null}
      <DataTable
        rows={customers}
        emptyState="No customers found."
        columns={[
          { key: "name", header: "Name" },
          { key: "email", header: "Email" },
          { key: "createdAt", header: "Created", render: (value) => formatDate(String(value)) }
        ]}
      />
    </div>
  );
}

