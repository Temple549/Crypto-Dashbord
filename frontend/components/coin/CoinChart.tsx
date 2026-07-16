"use client";

import { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
  type ScriptableContext,
} from "chart.js";

import { JSX } from "react/jsx-runtime";
import { useCoinChart } from "../../hooks/use-coin-chart";
import { formatCurrency } from "../../utils/formatters";
import styles from "./CoinChart.module.css";

ChartJS.register(
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
);

interface CoinChartProps {
  coinId: string;
  coinName: string;
}

const TIME_RANGES = [
  { label: "24H", value: "1" },
  { label: "7D", value: "7" },
  { label: "30D", value: "30" },
  { label: "90D", value: "90" },
  { label: "1Y", value: "365" },
] as const;

function formatChartDate(timestamp: number, days: string): string {
  const date = new Date(timestamp);

  if (days === "1") {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  if (days === "7" || days === "30") {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
}

function formatTooltipDate(timestamp: number, days: string): string {
  const date = new Date(timestamp);

  if (days === "1") {
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function CoinChart({ coinId, coinName }: CoinChartProps): JSX.Element {
  const { chartData, isLoading, error, days, setDays, refetch } =
    useCoinChart(coinId);

  const isPositive = useMemo(() => {
    if (!chartData || chartData.prices.length < 2) {
      return true;
    }

    const firstPrice = chartData.prices[0]?.[1] ?? 0;
    const lastPrice =
      chartData.prices[chartData.prices.length - 1]?.[1] ?? 0;

    return lastPrice >= firstPrice;
  }, [chartData]);

  const lineColor = isPositive ? "#16C784" : "#EA3943";

  const data = useMemo<ChartData<"line">>(() => {
    if (!chartData) {
      return { datasets: [] };
    }

    return {
      datasets: [
        {
          data: chartData.prices.map(([timestamp, price]) => ({
            x: timestamp,
            y: price,
          })),
          borderColor: lineColor,
          backgroundColor: (context: ScriptableContext<"line">) => {
            const chart = context.chart;
            const { ctx, chartArea } = chart;

            if (!chartArea) {
              return "transparent";
            }

            const gradient = ctx.createLinearGradient(
              0,
              chartArea.top,
              0,
              chartArea.bottom,
            );

            if (isPositive) {
              gradient.addColorStop(0, "rgba(22, 199, 132, 0.28)");
              gradient.addColorStop(1, "rgba(22, 199, 132, 0)");
            } else {
              gradient.addColorStop(0, "rgba(234, 57, 67, 0.28)");
              gradient.addColorStop(1, "rgba(234, 57, 67, 0)");
            }

            return gradient;
          },
          borderWidth: 2,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: lineColor,
          pointHoverBorderColor: "#ffffff",
          pointHoverBorderWidth: 2,
          tension: 0.35,
        },
      ],
    };
  }, [chartData, isPositive, lineColor]);

  const options = useMemo<ChartOptions<"line">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 750,
        easing: "easeInOutQuart",
      },
      interaction: {
        mode: "nearest",
        intersect: false,
        axis: "x",
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(11, 18, 32, 0.95)",
          borderColor: "rgba(148, 163, 184, 0.2)",
          borderWidth: 1,
          padding: 12,
          titleColor: "#94a3b8",
          bodyColor: "#f8fafc",
          bodyFont: {
            weight: 700,
          },
          displayColors: false,
          callbacks: {
            title: (items) => {
              const firstItem = items[0];

              if (!firstItem) {
                return "";
              }

              const xValue = firstItem.parsed.x;

              if (typeof xValue !== "number") {
                return "";
              }

              return formatTooltipDate(xValue, days);
            },
            label: (item) => {
              const yValue = item.parsed.y;

              if (typeof yValue !== "number") {
                return "";
              }

              return formatCurrency(yValue, 8);
            },
          },
        },
      },
      scales: {
        x: {
          type: "linear",
          grid: {
            color: "rgba(148, 163, 184, 0.06)",
          },
          border: {
            display: false,
          },
          ticks: {
            color: "#64748b",
            maxTicksLimit: 7,
            maxRotation: 0,
            callback: (value) => formatChartDate(Number(value), days),
          },
        },
        y: {
          grid: {
            color: "rgba(148, 163, 184, 0.06)",
          },
          border: {
            display: false,
          },
          ticks: {
            color: "#64748b",
            maxTicksLimit: 6,
            callback: (value) => formatCurrency(Number(value), 2),
          },
        },
      },
    }),
    [days],
  );

  return (
    <section className={styles.chartSection}>
      <div className={styles.header}>
        <div>
          <span className="eyebrow">Price chart</span>
          <h2>{coinName} price history</h2>
        </div>
        <div
          className={styles.rangeSelector}
          role="group"
          aria-label="Chart time range"
        >
          {TIME_RANGES.map((range) => (
            <button
              key={range.value}
              type="button"
              className={`${styles.rangeButton} ${
                days === range.value ? styles.rangeButtonActive : ""
              }`}
              onClick={() => setDays(range.value)}
              aria-pressed={days === range.value}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.chartContainer}>
        {isLoading ? (
          <div className={styles.skeleton} aria-label="Loading chart" />
        ) : null}

        {error ? (
          <div className={styles.errorState} role="alert">
            <p>{error}</p>
            <button
              className="button button--primary"
              type="button"
              onClick={refetch}
            >
              Retry
            </button>
          </div>
        ) : null}

        {chartData && !isLoading && !error ? (
          <Line data={data} options={options} />
        ) : null}
      </div>
    </section>
  );
}
