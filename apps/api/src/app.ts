import cors from "cors";
import express, { type Express } from "express";

import { env } from "./config/env";
import { PostgresErpRepository } from "./db/postgresRepository";
import { pool } from "./db/pool";
import { createLlmService } from "./llm/createLlmService";
import { createChatRouter } from "./routes/chatRoutes";
import { createCustomersRouter } from "./routes/customersRoutes";
import { createDashboardRouter } from "./routes/dashboardRoutes";
import { createOrdersRouter } from "./routes/ordersRoutes";
import { ChatOrchestrator } from "./services/chatOrchestrator";
import { DashboardService } from "./services/dashboardService";
import { ToolExecutor } from "./tools/toolExecutor";

export const buildApp = (): Express => {
  const app = express();
  const repository = new PostgresErpRepository(pool);
  const llmService = createLlmService();
  const toolExecutor = new ToolExecutor(repository);
  const chatOrchestrator = new ChatOrchestrator(llmService, toolExecutor);
  const dashboardService = new DashboardService(repository);

  app.use(
    cors({
      origin: env.CORS_ORIGIN
    })
  );
  app.use(express.json());

  app.get("/api/health", (_request, response) => {
    response.json({ ok: true });
  });
  app.use("/api/chat", createChatRouter(chatOrchestrator));
  app.use("/api/dashboard", createDashboardRouter(dashboardService));
  app.use("/api/orders", createOrdersRouter(repository));
  app.use("/api/customers", createCustomersRouter(repository));

  app.use(
    (
      error: unknown,
      _request: express.Request,
      response: express.Response,
      _next: express.NextFunction
    ) => {
      const message = error instanceof Error ? error.message : "Unknown server error";
      response.status(400).json({ message });
    }
  );

  return app;
};

