"use client";

import { MarketRankingCard } from "./MarketRankingCard";
import styles from "./MarketRankings.module.css";
import type {
  MarketCoin,
  TrendingCoinItem,
} from "../../types/market.types";
import { JSX } from "react/jsx-runtime";

interface MarketRankingsProps {
  trending: TrendingCoinItem[];
  gainers: MarketCoin[];
  losers: MarketCoin[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function MarketRankings({
  trending,
  gainers,
  losers,
  isLoading,
  error,
  onRetry,
}: MarketRankingsProps): JSX.Element {
  if (error && !isLoading) {
    return (
      <div className={styles.errorState} role="alert">
        <p>{error}</p>
        <button className="button button--primary" type="button" onClick={onRetry}>
          Retry rankings
        </button>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      <MarketRankingCard
        title="Trending now"
        description="Assets attracting the most attention."
        type="trending"
        coins={trending}
        isLoading={isLoading}
      />
      <MarketRankingCard
        title="Top gainers"
        description="Strongest 24-hour performers."
        type="gainers"
        coins={gainers}
        isLoading={isLoading}
      />
      <MarketRankingCard
        title="Top losers"
        description="Largest 24-hour pullbacks."
        type="losers"
        coins={losers}
        isLoading={isLoading}
      />
    </div>
  );
}
