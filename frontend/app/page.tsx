"use client";

import { FiActivity, FiArrowUpRight, FiBarChart2 } from "react-icons/fi";

import { MarketOverview } from "../components/dashboard/MarketOverview";
import { MarketRankings } from "../components/market/MarketRankings";
import { CoinSearch } from "../components/market/CoinSearch";
import { CoinTable } from "../components/market/CoinTable";
import { useCoinSearch } from "../hooks/use-coin-search";
import { useMarkets } from "../hooks/use-markets";
import { useTrending } from "../hooks/use-trending";
import { JSX } from "react/jsx-runtime";

export default function HomePage(): JSX.Element {
  const { coins, isLoading, error, refetch } = useMarkets();
  const { query, setQuery, filteredCoins } = useCoinSearch(coins);
  const {
    trending,
    gainers,
    losers,
    isLoading: rankingsLoading,
    error: rankingsError,
    refetch: refetchRankings,
  } = useTrending();

  return (
    <section className="dashboard-page">
      <div className="container">
        <section className="hero-section">
          <div className="hero-section__content">
            <span className="eyebrow">
              <FiActivity aria-hidden="true" />
              Real-time market intelligence
            </span>

            <h1>
              Navigate the
              <span> crypto market </span>
              with clarity.
            </h1>

            <p>
              Track market momentum, discover emerging assets, and make
              informed decisions from one focused workspace.
            </p>

            <a className="button button--primary" href="#markets">
              Explore markets
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="hero-section__visual" aria-hidden="true">
            <div className="hero-orbit hero-orbit--outer" />
            <div className="hero-orbit hero-orbit--inner" />
            <div className="hero-core">
              <FiBarChart2 />
              <span>MARKETS</span>
            </div>
          </div>
        </section>

        <section id="markets" className="market-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Market overview</span>
              <h2>Live market pulse</h2>
            </div>
            <p>
              Aggregated from the top tracked assets and refreshed from the
              market API.
            </p>
          </div>

          <MarketOverview
            coins={coins}
            error={error}
            isLoading={isLoading}
            onRetry={refetch}
          />

          <section className="rankings-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Market momentum</span>
                <h2>What is moving now</h2>
              </div>
              <p>
                Discover attention, momentum, and weakness across the tracked
                market.
              </p>
            </div>

            <MarketRankings
              trending={trending}
              gainers={gainers}
              losers={losers}
              isLoading={rankingsLoading}
              error={rankingsError}
              onRetry={refetchRankings}
            />
          </section>

          <div className="market-table-section">
            <div className="section-heading section-heading--table">
              <div>
                <span className="eyebrow">Market directory</span>
                <h2>Top 100 assets</h2>
              </div>
              <CoinSearch
                query={query}
                onQueryChange={setQuery}
                resultCount={filteredCoins.length}
              />
            </div>

            <CoinTable
              coins={filteredCoins}
              error={error}
              isLoading={isLoading}
              onRetry={refetch}
            />
          </div>
        </section>
      </div>
    </section>
  );
}
