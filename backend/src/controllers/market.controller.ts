import type { RequestHandler } from "express";

import {
  getGainers,
  getLosers,
  getMarkets,
  getTrending,
} from "../services/coingecko.service.js";

export const getCoins: RequestHandler = async (_request, response, next) => {
  try {
    const coins = await getMarkets();

    response.status(200).json({
      success: true,
      data: coins,
    });
  } catch (error: unknown) {
    next(error);
  }
};

export const getTrendingCoins: RequestHandler = async (
  _request,
  response,
  next,
) => {
  try {
    const trending = await getTrending();

    response.status(200).json({
      success: true,
      data: trending,
    });
  } catch (error: unknown) {
    next(error);
  }
};

export const getTopGainers: RequestHandler = async (
  _request,
  response,
  next,
) => {
  try {
    const gainers = await getGainers();

    response.status(200).json({
      success: true,
      data: gainers,
    });
  } catch (error: unknown) {
    next(error);
  }
};

export const getTopLosers: RequestHandler = async (
  _request,
  response,
  next,
) => {
  try {
    const losers = await getLosers();

    response.status(200).json({
      success: true,
      data: losers,
    });
  } catch (error: unknown) {
    next(error);
  }
};
