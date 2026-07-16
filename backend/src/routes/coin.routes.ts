import { Router } from "express";

import { getCoinDetails } from "../controllers/coin.controller.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import { coinIdParamsSchema } from "../validators/coin.validators.js";

const coinRouter = Router();

coinRouter.get(
  "/coin/:id",
  validateRequest(coinIdParamsSchema, "params"),
  getCoinDetails,
);

export default coinRouter;
