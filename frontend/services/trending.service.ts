import type { ApiResponse } from "../types/api.types";
import type {
  MarketCoin,
  TrendingCoinItem,
} from "../types/market.types";
import apiClient from "./api-client";

interface BackendTrendingItem {
  item: {
    id: string;
    name: string;
    symbol: string;
    thumb: string;
    large: string;
    market_cap_rank: number | null;
    price_btc: number;
    score: number;
    data?: {
      price_change_percentage_24h?: Record<string, number>;
    };
  };
}

interface BackendTrendingResponse {
  coins: BackendTrendingItem[];
  nfts: unknown[];
  categories: unknown[];
}

export async function fetchTrendingCoins(): Promise<TrendingCoinItem[]> {
  const response = await apiClient.get<
    ApiResponse<BackendTrendingResponse>
  >("/trending");

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data.coins.map(({ item }) => ({
    id: item.id,
    name: item.name,
    symbol: item.symbol,
    thumb: item.thumb,
    large: item.large,
    marketCapRank: item.market_cap_rank,
    priceBtc: item.price_btc,
    score: item.score,
    priceChangePercentage24h:
      item.data?.price_change_percentage_24h?.usd ?? null,
  }));
}

export async function fetchTopGainers(): Promise<MarketCoin[]> {
  const response = await apiClient.get<ApiResponse<MarketCoin[]>>("/gainers");

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}

export async function fetchTopLosers(): Promise<MarketCoin[]> {
  const response = await apiClient.get<ApiResponse<MarketCoin[]>>("/losers");

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
