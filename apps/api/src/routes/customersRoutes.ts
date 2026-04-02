import { Router } from "express";

import type { ErpRepository } from "../types/repository";

export const createCustomersRouter = (repository: ErpRepository): Router => {
  const router = Router();

  router.get("/", async (_request, response, next) => {
    try {
      const customers = await repository.listCustomers();
      response.json({ customers });
    } catch (error) {
      next(error);
    }
  });

  return router;
};

