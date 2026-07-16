import type { ApiResponse } from "../types/api.types";
import type { CoinDetail } from "../types/coin.types";
import apiClient from "./api-client";

export async function fetchCoinDetails(
  coinId: string,
): Promise<CoinDetail> {
  const response = await apiClient.get<ApiResponse<CoinDetail>>(
    `/coin/${encodeURIComponent(coinId)}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
