import type { ErrorRequestHandler } from "express";

import { env } from "../config/env.js";
import type { ApiErrorResponse } from "../types/api.types.js";
import { AppError } from "../utils/app-error.js";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next,
): void => {
  const isAppError = error instanceof AppError;
  const statusCode = isAppError ? error.statusCode : 500;

  const message =
    isAppError || env.NODE_ENV !== "production"
      ? error instanceof Error
        ? error.message
        : "Unexpected server error."
      : "Internal server error.";

  const payload: ApiErrorResponse = {
    success: false,
    message,
    statusCode,
  };

  if (!isAppError) {
    console.error(error);
  }

  response.status(statusCode).json(payload);
};
