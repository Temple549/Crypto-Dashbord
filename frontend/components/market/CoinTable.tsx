"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { JSX } from "react/jsx-runtime";

import type { MarketCoin } from "../../types/market.types";
import {
  formatCompactNumber,
  formatCurrency,
  formatPercentage,
} from "../../utils/formatters";
import { CoinSparkline } from "./CoinSparkline";
import styles from "./CoinTable.module.css";

interface CoinTableProps {
  coins: MarketCoin[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

function TableSkeleton(): JSX.Element {
  return (
    <div className={styles.skeletonWrapper} aria-label="Loading coin table">
      {Array.from({ length: 8 }).map((_, index) => (
        <div className={styles.skeletonRow} key={index}>
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

function ChangeValue({
  value,
}: {
  value: number | null;
}): JSX.Element {
  const isPositive = (value ?? 0) >= 0;
  const className = isPositive ? styles.positive : styles.negative;
  const Icon = isPositive ? FiArrowUpRight : FiArrowDownRight;

  return (
    <span className={`${styles.change} ${className}`}>
      <Icon aria-hidden="true" />
      {formatPercentage(value)}
    </span>
  );
}

export function CoinTable({
  coins,
  isLoading,
  error,
  onRetry,
}: CoinTableProps): JSX.Element {
  if (isLoading) {
    return <TableSkeleton />;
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

  if (coins.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No coins match your search.</p>
      </div>
    );
  }

  return (
    <div className={styles.tableShell}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Asset</th>
              <th scope="col">Price</th>
              <th scope="col">24h</th>
              <th scope="col">Market cap</th>
              <th scope="col">Volume</th>
              <th scope="col">Supply</th>
              <th scope="col">7d trend</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin, index) => (
              <motion.tr
                key={coin.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: Math.min(index * 0.015, 0.25) }}
              >
                <td className={styles.rank}>{coin.market_cap_rank ?? index + 1}</td>
                <td>
                  <Link className={styles.asset} href={`/coins/${coin.id}`}>
                    <img
                      src={coin.image}
                      alt=""
                      width={34}
                      height={34}
                      loading="lazy"
                    />
                    <span>
                      <strong>{coin.name}</strong>
                      <small>{coin.symbol.toUpperCase()}</small>
                    </span>
                  </Link>
                </td>
                <td className={styles.price}>
                  {formatCurrency(coin.current_price, 8)}
                </td>
                <td>
                  <ChangeValue value={coin.price_change_percentage_24h} />
                </td>
                <td>{formatCurrency(coin.market_cap, 2)}</td>
                <td>{formatCurrency(coin.total_volume, 2)}</td>
                <td>{formatCompactNumber(coin.circulating_supply, 2)}</td>
                <td>
                  <CoinSparkline coin={coin} />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
