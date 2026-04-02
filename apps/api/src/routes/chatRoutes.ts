import { Router } from "express";
import { z } from "zod";

import { ChatOrchestrator } from "../services/chatOrchestrator";

const chatRequestSchema = z.object({
  messages: z.array(
    z.object({
      id: z.string(),
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1)
    })
  )
});

export const createChatRouter = (chatOrchestrator: ChatOrchestrator): Router => {
  const router = Router();

  router.post("/", async (request, response, next) => {
    try {
      const payload = chatRequestSchema.parse(request.body);
      const result = await chatOrchestrator.run(payload.messages);
      response.json(result);
    } catch (error) {
      next(error);
    }
  });

  return router;
};

