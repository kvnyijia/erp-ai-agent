import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ path: process.env.NODE_ENV === "test" ? undefined : "../../.env" });
dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.string().default("development"),
  API_PORT: z.coerce.number().default(4000),
  POSTGRES_URL: z.string().default("postgres://postgres:postgres@localhost:5432/erp_ai_agent"),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  LLM_MODE: z.enum(["mock", "real"]).default("mock"),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default("gpt-4.1-mini")
});

export const env = envSchema.parse(process.env);

