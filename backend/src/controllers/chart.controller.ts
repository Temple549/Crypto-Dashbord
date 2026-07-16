import type { RequestHandler } from "express";

import { getChart } from "../services/coingecko.service.js";

export const getCoinChart: RequestHandler = async (
  request,
  response,
  next,
) => {
  const coinId = request.params.id;

  if (typeof coinId !== "string" || coinId.length === 0) {
    response.status(400).json({
      success: false,
      message: "A valid coin identifier is required.",
      statusCode: 400,
    });
    return;
  }

  const daysParameter = request.query.days;
  const days = typeof daysParameter === "string" ? daysParameter : "1";

  try {
    const chart = await getChart(coinId, days);

    response.status(200).json({
      success: true,
      data: chart,
    });
  } catch (error: unknown) {
    next(error);
  }
};
