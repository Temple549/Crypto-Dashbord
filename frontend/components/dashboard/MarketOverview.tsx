"use client";

import { motion } from "framer-motion";
import {
  FiActivity,
  FiBarChart2,
  FiTrendingDown,
  FiTrendingUp,
} from "react-icons/fi";
import { JSX } from "react/jsx-runtime";

import type { MarketCoin } from "../../types/market.types";
import {
  formatCompactNumber,
  formatCurrency,
  formatPercentage,
} from "../../utils/formatters";
import styles from "./MarketOverview.module.css";

interface MarketOverviewProps {
  coins: MarketCoin[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

interface OverviewMetric {
  label: string;
  value: string;
  change?: number | null;
  icon: typeof FiActivity;
}

function calculateOverview(coins: MarketCoin[]): OverviewMetric[] {
  const totalMarketCap = coins.reduce(
    (total, coin) => total + (coin.market_cap ?? 0),
    0,
  );

  const totalVolume = coins.reduce(
    (total, coin) => total + (coin.total_volume ?? 0),
    0,
  );

  const weightedMarketChange =
    totalMarketCap > 0
      ? coins.reduce(
          (total, coin) =>
            total +
            (coin.market_cap ?? 0) *
              (coin.price_change_percentage_24h ?? 0),
          0,
        ) / totalMarketCap
      : null;

  const bitcoin = coins.find((coin) => coin.id === "bitcoin");
  const ethereum = coins.find((coin) => coin.id === "ethereum");

  const bitcoinMarketCap = bitcoin?.market_cap ?? 0;
  const ethereumMarketCap = ethereum?.market_cap ?? 0;

  const bitcoinDominance =
    totalMarketCap > 0 ? (bitcoinMarketCap / totalMarketCap) * 100 : null;

  const ethereumDominance =
    totalMarketCap > 0 ? (ethereumMarketCap / totalMarketCap) * 100 : null;

  return [
    {
      label: "Total market cap",
      value: formatCurrency(totalMarketCap, 2),
      icon: FiBarChart2,
    },
    {
      label: "24h trading volume",
      value: formatCurrency(totalVolume, 2),
      icon: FiActivity,
    },
    {
      label: "Market change",
      value: formatPercentage(weightedMarketChange),
      change: weightedMarketChange,
      icon: weightedMarketChange !== null && weightedMarketChange >= 0
        ? FiTrendingUp
        : FiTrendingDown,
    },
    {
      label: "BTC dominance",
      value: formatPercentage(bitcoinDominance),
      icon: FiTrendingUp,
    },
    {
      label: "ETH dominance",
      value: formatPercentage(ethereumDominance),
      icon: FiTrendingUp,
    },
    {
      label: "Tracked assets",
      value: formatCompactNumber(coins.length, 0),
      icon: FiActivity,
    },
  ];
}

function OverviewSkeleton(): JSX.Element {
  return (
    <div className={styles.grid} aria-label="Loading market overview">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className={`${styles.card} ${styles.skeleton}`} key={index} />
      ))}
    </div>
  );
}

export function MarketOverview({
  coins,
  isLoading,
  error,
  onRetry,
}: MarketOverviewProps): JSX.Element {
  if (isLoading) {
    return <OverviewSkeleton />;
  }

  if (error) {
    return (
      <div className={styles.errorState} role="alert">
        <p>{error}</p>
        <button className="button button--primary" type="button" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  const metrics = calculateOverview(coins);

  return (
    <div className={styles.grid}>
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const changeClass =
          metric.change === undefined || metric.change === null
            ? ""
            : metric.change >= 0
              ? styles.positive
              : styles.negative;

        return (
          <motion.article
            className={styles.card}
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.35 }}
          >
            <div className={styles.cardHeader}>
              <span>{metric.label}</span>
              <Icon aria-hidden="true" />
            </div>
            <strong className={changeClass}>{metric.value}</strong>
          </motion.article>
        );
      })}
    </div>
  );
}
