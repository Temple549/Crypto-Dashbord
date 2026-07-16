import type { ApiResponse } from "../types/api.types";
import type { MarketCoin } from "../types/market.types";
import apiClient from "./api-client";

export async function fetchMarkets(): Promise<MarketCoin[]> {
  const response = await apiClient.get<ApiResponse<MarketCoin[]>>("/coins");

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
