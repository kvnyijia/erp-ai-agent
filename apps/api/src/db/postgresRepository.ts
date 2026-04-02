import type {
  Customer,
  CustomerLookupResult,
  Order,
  RevenueSeriesPoint,
  RevenueSummary
} from "@erp/shared";
import type { Pool } from "pg";

import type { ErpRepository, RepositoryCustomerRow, RepositoryOrderRow } from "../types/repository";

const toOrder = (row: RepositoryOrderRow): Order => ({
  id: row.id,
  customerId: row.customerId,
  customerName: row.customerName,
  customerEmail: row.customerEmail,
  status: row.status,
  totalAmount: Number(row.totalAmount),
  createdAt: row.createdAt.toISOString()
});

const toCustomer = (row: RepositoryCustomerRow): Customer => ({
  id: row.id,
  name: row.name,
  email: row.email,
  createdAt: row.createdAt.toISOString()
});

export class PostgresErpRepository implements ErpRepository {
  public constructor(private readonly db: Pool) {}

  public async listOrders(): Promise<Order[]> {
    const result = await this.db.query<RepositoryOrderRow>(
      `
        SELECT
          o.id,
          o.customer_id AS "customerId",
          c.name AS "customerName",
          c.email AS "customerEmail",
          o.status,
          o.total_amount AS "totalAmount",
          o.created_at AS "createdAt"
        FROM orders o
        INNER JOIN customers c ON c.id = o.customer_id
        ORDER BY o.created_at DESC
      `
    );

    return result.rows.map(toOrder);
  }

  public async listCustomers(): Promise<Customer[]> {
    const result = await this.db.query<RepositoryCustomerRow>(
      `
        SELECT
          id,
          name,
          email,
          created_at AS "createdAt"
        FROM customers
        ORDER BY created_at DESC
      `
    );

    return result.rows.map(toCustomer);
  }

  public async getRecentOrders(limit: number): Promise<Order[]> {
    const result = await this.db.query<RepositoryOrderRow>(
      `
        SELECT
          o.id,
          o.customer_id AS "customerId",
          c.name AS "customerName",
          c.email AS "customerEmail",
          o.status,
          o.total_amount AS "totalAmount",
          o.created_at AS "createdAt"
        FROM orders o
        INNER JOIN customers c ON c.id = o.customer_id
        ORDER BY o.created_at DESC
        LIMIT $1
      `,
      [limit]
    );

    return result.rows.map(toOrder);
  }

  public async getCustomerByEmail(email: string): Promise<CustomerLookupResult | null> {
    const result = await this.db.query<RepositoryCustomerRow>(
      `
        SELECT
          id,
          name,
          email,
          created_at AS "createdAt"
        FROM customers
        WHERE LOWER(email) = LOWER($1)
        LIMIT 1
      `,
      [email]
    );

    const customer = result.rows.at(0);
    return customer ? toCustomer(customer) : null;
  }

  public async getRevenueSummary(days: number): Promise<RevenueSummary> {
    const result = await this.db.query<{
      revenue: string | null;
      orderCount: string;
      averageOrderValue: string | null;
      fromDate: Date;
      toDate: Date;
    }>(
      `
        SELECT
          COALESCE(SUM(total_amount), 0)::text AS revenue,
          COUNT(*)::text AS "orderCount",
          COALESCE(AVG(total_amount), 0)::text AS "averageOrderValue",
          NOW() - ($1::int || ' days')::interval AS "fromDate",
          NOW() AS "toDate"
        FROM orders
        WHERE created_at >= NOW() - ($1::int || ' days')::interval
      `,
      [days]
    );

    const row = result.rows[0];

    return {
      revenue: Number(row.revenue ?? "0"),
      orderCount: Number(row.orderCount),
      averageOrderValue: Number(row.averageOrderValue ?? "0"),
      fromDate: row.fromDate.toISOString(),
      toDate: row.toDate.toISOString()
    };
  }

  public async getOrdersSince(days: number): Promise<Order[]> {
    const result = await this.db.query<RepositoryOrderRow>(
      `
        SELECT
          o.id,
          o.customer_id AS "customerId",
          c.name AS "customerName",
          c.email AS "customerEmail",
          o.status,
          o.total_amount AS "totalAmount",
          o.created_at AS "createdAt"
        FROM orders o
        INNER JOIN customers c ON c.id = o.customer_id
        WHERE o.created_at >= NOW() - ($1::int || ' days')::interval
        ORDER BY o.created_at DESC
      `,
      [days]
    );

    return result.rows.map(toOrder);
  }

  public async getCustomerCountSince(days: number): Promise<number> {
    const result = await this.db.query<{ customerCount: string }>(
      `
        SELECT COUNT(*)::text AS "customerCount"
        FROM customers
        WHERE created_at >= NOW() - ($1::int || ' days')::interval
      `,
      [days]
    );

    return Number(result.rows[0]?.customerCount ?? "0");
  }

  public async getDailyRevenueSeries(days: number): Promise<RevenueSeriesPoint[]> {
    const result = await this.db.query<{ date: string; revenue: string }>(
      `
        WITH days AS (
          SELECT generate_series(
            CURRENT_DATE - ($1::int - 1),
            CURRENT_DATE,
            interval '1 day'
          )::date AS day
        ),
        revenue_by_day AS (
          SELECT
            DATE(created_at) AS day,
            SUM(total_amount)::text AS revenue
          FROM orders
          WHERE created_at >= CURRENT_DATE - ($1::int - 1)
          GROUP BY DATE(created_at)
        )
        SELECT
          days.day::text AS date,
          COALESCE(revenue_by_day.revenue, '0') AS revenue
        FROM days
        LEFT JOIN revenue_by_day ON revenue_by_day.day = days.day
        ORDER BY days.day ASC
      `,
      [days]
    );

    return result.rows.map((row) => ({
      date: row.date,
      revenue: Number(row.revenue)
    }));
  }
}

