import type { RequestHandler } from "express";

import { getCoin } from "../services/coingecko.service.js";

export const getCoinDetails: RequestHandler = async (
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

  try {
    const coin = await getCoin(coinId);

    response.status(200).json({
      success: true,
      data: coin,
    });
  } catch (error: unknown) {
    next(error);
  }
};
