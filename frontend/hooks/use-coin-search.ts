"use client";

import { useMemo, useState } from "react";

import type { MarketCoin } from "../types/market.types";

interface UseCoinSearchResult {
  query: string;
  setQuery: (value: string) => void;
  filteredCoins: MarketCoin[];
}

export function useCoinSearch(coins: MarketCoin[]): UseCoinSearchResult {
  const [query, setQuery] = useState("");

  const filteredCoins = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return coins;
    }

    return coins.filter((coin) => {
      return (
        coin.name.toLowerCase().includes(normalizedQuery) ||
        coin.symbol.toLowerCase().includes(normalizedQuery) ||
        coin.id.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [coins, query]);

  return {
    query,
    setQuery,
    filteredCoins,
  };
}
