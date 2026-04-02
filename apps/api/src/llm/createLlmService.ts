import { env } from "../config/env";
import type { LlmService } from "../types/tooling";
import { MockLlmService } from "./mockLlmService";
import { OpenAiLlmService } from "./openAiLlmService";

export const createLlmService = (): LlmService =>
  env.LLM_MODE === "real" ? new OpenAiLlmService() : new MockLlmService();

