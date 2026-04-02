import { Router } from "express";

import type { ErpRepository } from "../types/repository";

export const createOrdersRouter = (repository: ErpRepository): Router => {
  const router = Router();

  router.get("/", async (_request, response, next) => {
    try {
      const orders = await repository.listOrders();
      response.json({ orders });
    } catch (error) {
      next(error);
    }
  });

  return router;
};

