"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiChevronRight,
} from "react-icons/fi";

import type {
  MarketCoin,
  TrendingCoinItem,
} from "../../types/market.types";
import {
  formatCurrency,
  formatPercentage,
} from "../../utils/formatters";
import styles from "./MarketRankingCard.module.css";
import { JSX } from "react/jsx-runtime";

interface MarketRankingCardProps {
  title: string;
  description: string;
  type: "trending" | "gainers" | "losers";
  coins: MarketCoin[] | TrendingCoinItem[];
  isLoading: boolean;
}

function isMarketCoin(
  coin: MarketCoin | TrendingCoinItem,
): coin is MarketCoin {
  return "current_price" in coin;
}

function getCoinDisplayData(coin: MarketCoin | TrendingCoinItem) {
  if (isMarketCoin(coin)) {
    return {
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      image: coin.image,
      price: formatCurrency(coin.current_price, 8),
      change: coin.price_change_percentage_24h,
      rank: coin.market_cap_rank,
    };
  }

  return {
    id: coin.id,
    name: coin.name,
    symbol: coin.symbol,
    image: coin.thumb,
    price: "Trending",
    change: coin.priceChangePercentage24h,
    rank: coin.marketCapRank,
  };
}

function RankingSkeleton(): JSX.Element {
  return (
    <div className={styles.list} aria-label="Loading market rankings">
      {Array.from({ length: 5 }).map((_, index) => (
        <div className={styles.skeletonRow} key={index}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

export function MarketRankingCard({
  title,
  description,
  type,
  coins,
  isLoading,
}: MarketRankingCardProps): JSX.Element {
  return (
    <article className={`${styles.card} ${styles[type]}`}>
      <header className={styles.header}>
        <div>
          <span className="eyebrow">{title}</span>
          <p>{description}</p>
        </div>
        <FiChevronRight aria-hidden="true" />
      </header>

      {isLoading ? (
        <RankingSkeleton />
      ) : (
        <div className={styles.list}>
          {coins.slice(0, 10).map((coin, index) => {
            const display = getCoinDisplayData(coin);
            const isPositive = (display.change ?? 0) >= 0;
            const ChangeIcon = isPositive
              ? FiArrowUpRight
              : FiArrowDownRight;

            return (
              <motion.div
                className={styles.row}
                key={display.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.22,
                  delay: Math.min(index * 0.035, 0.3),
                }}
              >
                <span className={styles.rank}>{index + 1}</span>

                <Link
                  href={`/coins/${display.id}`}
                  className={styles.asset}
                >
                  <img
                    src={display.image}
                    alt=""
                    width={30}
                    height={30}
                    loading="lazy"
                  />
                  <span>
                    <strong>{display.name}</strong>
                    <small>{display.symbol.toUpperCase()}</small>
                  </span>
                </Link>

                <div className={styles.value}>
                  <strong>{display.price}</strong>
                  {display.change !== null ? (
                    <span
                      className={
                        isPositive ? styles.positive : styles.negative
                      }
                    >
                      <ChangeIcon aria-hidden="true" />
                      {formatPercentage(display.change)}
                    </span>
                  ) : null}
                </div>
              </motion.div>
            );
          })}

          {coins.length === 0 ? (
            <p className={styles.empty}>No ranking data available.</p>
          ) : null}
        </div>
      )}
    </article>
  );
}
