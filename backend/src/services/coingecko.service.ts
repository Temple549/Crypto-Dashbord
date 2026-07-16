import axios from "axios";

import { coingeckoClient } from "../config/coingecko.js";
import { AppError } from "../utils/app-error.js";
import type {
  ChartResponse,
  CoinDetail,
  CoinMarket,
  TrendingResponse,
} from "../types/coingecko.types.js";

function getUpstreamError(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 429) {
      return new AppError(
        "Market data provider rate limit reached. Please try again later.",
        429,
      );
    }

    if (error.code === "ECONNABORTED") {
      return new AppError(
        "Market data provider request timed out.",
        504,
      );
    }

    if (error.response?.status === 404) {
      return new AppError("Coin data was not found.", 404);
    }

    return new AppError(
      "Market data provider is currently unavailable.",
      502,
    );
  }

  return new AppError("Unable to retrieve market data.", 502);
}

export async function getMarkets(): Promise<CoinMarket[]> {
  try {
    const response = await coingeckoClient.get<CoinMarket[]>("/coins/markets", {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 100,
        page: 1,
        sparkline: true,
        price_change_percentage: "24h",
      },
    });

    return response.data;
  } catch (error: unknown) {
    throw getUpstreamError(error);
  }
}

export async function getTrending(): Promise<TrendingResponse> {
  try {
    const response = await coingeckoClient.get<TrendingResponse>(
      "/search/trending",
    );

    return response.data;
  } catch (error: unknown) {
    throw getUpstreamError(error);
  }
}

export async function getCoin(id: string): Promise<CoinDetail> {
  try {
    const response = await coingeckoClient.get<CoinDetail>(`/coins/${id}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    });

    return response.data;
  } catch (error: unknown) {
    throw getUpstreamError(error);
  }
}

export async function getChart(
  id: string,
  days: string,
): Promise<ChartResponse> {
  try {
    const response = await coingeckoClient.get<ChartResponse>(
      `/coins/${id}/market_chart`,
      {
        params: {
          vs_currency: "usd",
          days,
          interval: days === "1" ? "hourly" : "daily",
        },
      },
    );

    return response.data;
  } catch (error: unknown) {
    throw getUpstreamError(error);
  }
}

export async function getGainers(): Promise<CoinMarket[]> {
  const markets = await getMarkets();

  return [...markets]
    .filter(
      (coin) =>
        typeof coin.price_change_percentage_24h === "number" &&
        coin.price_change_percentage_24h > 0,
    )
    .sort(
      (firstCoin, secondCoin) =>
        (secondCoin.price_change_percentage_24h ?? 0) -
        (firstCoin.price_change_percentage_24h ?? 0),
    )
    .slice(0, 10);
}

export async function getLosers(): Promise<CoinMarket[]> {
  const markets = await getMarkets();

  return [...markets]
    .filter(
      (coin) =>
        typeof coin.price_change_percentage_24h === "number" &&
        coin.price_change_percentage_24h < 0,
    )
    .sort(
      (firstCoin, secondCoin) =>
        (firstCoin.price_change_percentage_24h ?? 0) -
        (secondCoin.price_change_percentage_24h ?? 0),
    )
    .slice(0, 10);
}
