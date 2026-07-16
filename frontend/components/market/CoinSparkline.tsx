"use client";

import { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { JSX } from "react/jsx-runtime";

import type { MarketCoin } from "../../types/market.types";
import styles from "./CoinSparkline.module.css";

ChartJS.register(
  CategoryScale,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
);

interface CoinSparklineProps {
  coin: MarketCoin;
}

export function CoinSparkline({ coin }: CoinSparklineProps): JSX.Element {
  const prices = coin.sparkline_in_7d?.price ?? [];
  const isPositive = (coin.price_change_percentage_24h ?? 0) >= 0;
  const color = isPositive ? "#16C784" : "#EA3943";

  const data = useMemo<ChartData<"line">>(
    () => ({
      labels: prices.map((_, index) => index),
      datasets: [
        {
          data: prices,
          borderColor: color,
          backgroundColor: isPositive
            ? "rgba(22, 199, 132, 0.12)"
            : "rgba(234, 57, 67, 0.12)",
          borderWidth: 1.5,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 0,
          tension: 0.35,
        },
      ],
    }),
    [color, isPositive, prices],
  );

  const options = useMemo<ChartOptions<"line">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          enabled: false,
        },
      },
      scales: {
        x: {
          display: false,
        },
        y: {
          display: false,
        },
      },
      elements: {
        line: {
          capBezierPoints: true,
        },
      },
    }),
    [],
  );

  if (prices.length < 2) {
    return <span className={styles.empty}>—</span>;
  }

  return (
    <div className={styles.wrapper}>
      <Line data={data} options={options} />
    </div>
  );
}
