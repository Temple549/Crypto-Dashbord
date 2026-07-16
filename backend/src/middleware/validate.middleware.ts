import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";

import { AppError } from "../utils/app-error.js";

type RequestSource = "body" | "params" | "query";

export function validateRequest<T>(
  schema: ZodType<T>,
  source: RequestSource,
) {
  return (request: Request, _response: Response, next: NextFunction): void => {
    const result = schema.safeParse(request[source]);

    if (!result.success) {
      next(new AppError(`Invalid ${source} parameters.`, 400));
      return;
    }

    if (source === "body") {
      request.body = result.data;
    } else if (source === "params") {
      Object.assign(request.params, result.data);
    }

    next();
  };
}
