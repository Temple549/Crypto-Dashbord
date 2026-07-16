"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchMarkets } from "../services/market.service";
import type { MarketCoin } from "../types/market.types";

interface UseMarketsResult {
  coins: MarketCoin[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMarkets(): UseMarketsResult {
  const [coins, setCoins] = useState<MarketCoin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadMarkets(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const marketData = await fetchMarkets();

        if (isMounted) {
          setCoins(marketData);
        }
      } catch (requestError: unknown) {
        if (!isMounted) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load market data.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadMarkets();

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  return {
    coins,
    isLoading,
    error,
    refetch,
  };
}

