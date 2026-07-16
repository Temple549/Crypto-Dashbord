"use client";

import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUp,
  FiCalendar,
  FiExternalLink,
  FiHash,
  FiLayers,
  FiPackage,
  FiTrendingUp,
} from "react-icons/fi";

import type { CoinDetail } from "../../types/coin.types";
import {
  formatCompactNumber,
  formatCurrency,
  formatPercentage,
} from "../../utils/formatters";
import { CoinChart } from "./CoinChart";
import styles from "./CoinDetails.module.css";
import { JSX } from "react/jsx-runtime";

interface CoinDetailsProps {
  coin: CoinDetail;
}

interface StatItem {
  label: string;
  value: string;
  icon: typeof FiHash;
}

function getValue(
  values: Record<string, number> | undefined,
  currency = "usd",
): number | null {
  return values?.[currency] ?? null;
}

function getDescription(description: Record<string, string>): string {
  const englishDescription = description.en ?? "";

  return englishDescription
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(date: string | null): string {
  if (!date) {
    return "Not available";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(parsedDate);
}

export function CoinDetails({ coin }: CoinDetailsProps): JSX.Element {
  const marketData = coin.market_data;
  const currentPrice = getValue(marketData?.current_price);
  const marketCap = getValue(marketData?.market_cap);
  const volume = getValue(marketData?.total_volume);
  const high24h = getValue(marketData?.high_24h);
  const low24h = getValue(marketData?.low_24h);
  const ath = getValue(marketData?.ath);
  const atl = getValue(marketData?.atl);
  const change24h = marketData?.price_change_percentage_24h ?? null;
  const description = getDescription(coin.description);

  const priceChangeIcon =
    change24h !== null && change24h >= 0 ? FiArrowUp : FiArrowDown;

  const PriceChangeIcon = priceChangeIcon;

  const stats: StatItem[] = [
    {
      label: "Market cap",
      value: formatCurrency(marketCap),
      icon: FiLayers,
    },
    {
      label: "24h volume",
      value: formatCurrency(volume),
      icon: FiTrendingUp,
    },
    {
      label: "24h high",
      value: formatCurrency(high24h, 8),
      icon: FiArrowUp,
    },
    {
      label: "24h low",
      value: formatCurrency(low24h, 8),
      icon: FiArrowDown,
    },
    {
      label: "All-time high",
      value: formatCurrency(ath, 8),
      icon: FiArrowUp,
    },
    {
      label: "All-time low",
      value: formatCurrency(atl, 8),
      icon: FiArrowDown,
    },
    {
      label: "Circulating supply",
      value: formatCompactNumber(marketData?.circulating_supply),
      icon: FiPackage,
    },
    {
      label: "Maximum supply",
      value: formatCompactNumber(marketData?.max_supply),
      icon: FiPackage,
    },
  ];

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <img
            src={coin.image.large}
            alt={`${coin.name} logo`}
            width={72}
            height={72}
            className={styles.logo}
          />
          <div>
            <div className={styles.titleRow}>
              <h1>{coin.name}</h1>
              <span>{coin.symbol.toUpperCase()}</span>
            </div>
            <p>Rank #{coin.market_cap_rank ?? "—"}</p>
          </div>
        </div>

        <div className={styles.priceBlock}>
          <strong>{formatCurrency(currentPrice, 8)}</strong>
          <span
            className={
              change24h !== null && change24h >= 0
                ? styles.positive
                : styles.negative
            }
          >
            <PriceChangeIcon aria-hidden="true" />
            {formatPercentage(change24h)}
          </span>
        </div>
      </header>

      <CoinChart coinId={coin.id} coinName={coin.name} />

      <section className={styles.statsGrid} aria-label="Coin statistics">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              className={styles.statCard}
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
            >
              <span className={styles.statLabel}>
                <Icon aria-hidden="true" />
                {stat.label}
              </span>
              <strong>{stat.value}</strong>
            </motion.div>
          );
        })}
      </section>

      <section className={styles.contentGrid}>
        <div className={styles.descriptionCard}>
          <div className={styles.sectionTitle}>
            <FiHash aria-hidden="true" />
            <h2>About {coin.name}</h2>
          </div>
          <p>
            {description || `${coin.name} does not have a description available.`}
          </p>
        </div>

        <div className={styles.infoCard}>
          <div className={styles.sectionTitle}>
            <FiCalendar aria-hidden="true" />
            <h2>Asset information</h2>
          </div>

          <dl>
            <div>
              <dt>Genesis date</dt>
              <dd>{formatDate(coin.genesis_date)}</dd>
            </div>
            <div>
              <dt>Total supply</dt>
              <dd>{formatCompactNumber(marketData?.total_supply)}</dd>
            </div>
          </dl>

          <div className={styles.links}>
            {coin.links.homepage[0] ? (
              <a
                href={coin.links.homepage[0]}
                target="_blank"
                rel="noreferrer"
              >
                Website
                <FiExternalLink aria-hidden="true" />
              </a>
            ) : null}

            {coin.links.blockchain_site[0] ? (
              <a
                href={coin.links.blockchain_site[0]}
                target="_blank"
                rel="noreferrer"
              >
                Explorer
                <FiExternalLink aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </article>
  );
}
