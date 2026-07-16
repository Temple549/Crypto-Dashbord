"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchCoinChart } from "../services/chart.service";
import type { CoinChartData } from "../types/chart.types";

interface UseCoinChartResult {
  chartData: CoinChartData | null;
  isLoading: boolean;
  error: string | null;
  days: string;
  setDays: (value: string) => void;
  refetch: () => void;
}

export function useCoinChart(coinId: string): UseCoinChartResult {
  const [chartData, setChartData] = useState<CoinChartData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState("7");
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadChart(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchCoinChart(coinId, days);

        if (isMounted) {
          setChartData(data);
        }
      } catch (requestError: unknown) {
        if (!isMounted) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load chart data.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadChart();

    return () => {
      isMounted = false;
    };
  }, [coinId, days, refreshKey]);

  return {
    chartData,
    isLoading,
    error,
    days,
    setDays,
    refetch,
  };
}
