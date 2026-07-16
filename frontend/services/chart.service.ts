import type { ApiResponse } from "../types/api.types";
import type { CoinChartData } from "../types/chart.types";
import apiClient from "./api-client";

export async function fetchCoinChart(
  coinId: string,
  days: string,
): Promise<CoinChartData> {
  const response = await apiClient.get<ApiResponse<CoinChartData>>(
    `/chart/${encodeURIComponent(coinId)}?days=${days}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
