import { readFile } from "node:fs/promises";
import path from "node:path";

import dotenv from "dotenv";
import { Client } from "pg";

dotenv.config({ path: path.resolve(process.cwd(), "../../.env") });
dotenv.config();

const databaseUrl =
  process.env.POSTGRES_URL ?? "postgres://postgres:postgres@localhost:5432/erp_ai_agent";

const run = async () => {
  const schemaPath = path.resolve(process.cwd(), "../../db/schema.sql");
  const seedPath = path.resolve(process.cwd(), "../../db/seed.sql");
  const [schemaSql, seedSql] = await Promise.all([
    readFile(schemaPath, "utf8"),
    readFile(seedPath, "utf8")
  ]);

  const client = new Client({
    connectionString: databaseUrl
  });

  await client.connect();

  try {
    await client.query("BEGIN");
    await client.query(schemaSql);
    await client.query(seedSql);
    await client.query("COMMIT");
    // eslint-disable-next-line no-console
    console.log("Database schema and seed data applied.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
};

void run();

