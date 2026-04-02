import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DataTable } from "@/components/DataTable";

describe("DataTable", () => {
  it("renders rows and headers", () => {
    render(
      <DataTable
        emptyState="Nothing here"
        columns={[
          { key: "name", header: "Name" },
          { key: "status", header: "Status" }
        ]}
        rows={[
          { id: "1", name: "Order A", status: "paid" },
          { id: "2", name: "Order B", status: "shipped" }
        ]}
      />
    );

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Order A")).toBeInTheDocument();
    expect(screen.getByText("shipped")).toBeInTheDocument();
  });
});
