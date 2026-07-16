import type { RequestHandler } from "express";

import type { ApiSuccessResponse, HealthData } from "../types/api.types.js";
import { getHealthData } from "../services/health.service.js";

export const getHealth: RequestHandler = (_request, response): void => {
  const payload: ApiSuccessResponse<HealthData> = {
    success: true,
    data: getHealthData(),
  };

  response.status(200).json(payload);
};
