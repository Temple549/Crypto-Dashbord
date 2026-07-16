import { Router } from "express";

import { getCoinChart } from "../controllers/chart.controller.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import {
  chartQuerySchema,
  coinIdParamsSchema,
} from "../validators/coin.validators.js";

const chartRouter = Router();

chartRouter.get(
  "/chart/:id",
  validateRequest(coinIdParamsSchema, "params"),
  validateRequest(chartQuerySchema, "query"),
  getCoinChart,
);

export default chartRouter;
