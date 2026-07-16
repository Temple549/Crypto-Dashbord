import type { Request, Response } from "express";

import { AppError } from "../utils/app-error.js";

export function notFoundMiddleware(
  request: Request,
  _response: Response,
): void {
  throw new AppError(`Route not found: ${request.method} ${request.originalUrl}`, 404);
}
