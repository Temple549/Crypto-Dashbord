"use client";

import { useCallback, useEffect, useState } from "react";

import {
  fetchTopGainers,
  fetchTopLosers,
  fetchTrendingCoins,
} from "../services/trending.service";
import type {
  MarketCoin,
  TrendingCoinItem,
} from "../types/market.types";

interface UseTrendingResult {
  trending: TrendingCoinItem[];
  gainers: MarketCoin[];
  losers: MarketCoin[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useTrending(): UseTrendingResult {
  const [trending, setTrending] = useState<TrendingCoinItem[]>([]);
  const [gainers, setGainers] = useState<MarketCoin[]>([]);
  const [losers, setLosers] = useState<MarketCoin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadRankings(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const [trendingData, gainersData, losersData] =
          await Promise.all([
            fetchTrendingCoins(),
            fetchTopGainers(),
            fetchTopLosers(),
          ]);

        if (!isMounted) {
          return;
        }

        setTrending(trendingData);
        setGainers(gainersData);
        setLosers(losersData);
      } catch (requestError: unknown) {
        if (!isMounted) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load market rankings.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadRankings();

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  return {
    trending,
    gainers,
    losers,
    isLoading,
    error,
    refetch,
  };
}
