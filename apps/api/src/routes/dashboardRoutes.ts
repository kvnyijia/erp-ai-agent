import { Router } from "express";

import { DashboardService } from "../services/dashboardService";

export const createDashboardRouter = (dashboardService: DashboardService): Router => {
  const router = Router();

  router.get("/", async (_request, response, next) => {
    try {
      const dashboard = await dashboardService.getDashboard(30);
      response.json(dashboard);
    } catch (error) {
      next(error);
    }
  });

  return router;
};

