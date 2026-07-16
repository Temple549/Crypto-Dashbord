"use client";

import { FiSearch, FiX } from "react-icons/fi";
import { JSX } from "react/jsx-runtime";

interface CoinSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
}

export function CoinSearch({
  query,
  onQueryChange,
  resultCount,
}: CoinSearchProps): JSX.Element {
  return (
    <div className="coin-search">
      <FiSearch className="coin-search__icon" aria-hidden="true" />

      <input
        type="search"
        value={query}
        placeholder="Search by coin name, symbol, or ID"
        aria-label="Search cryptocurrency markets"
        onChange={(event) => onQueryChange(event.target.value)}
      />

      {query ? (
        <button
          type="button"
          className="coin-search__clear"
          aria-label="Clear coin search"
          onClick={() => onQueryChange("")}
        >
          <FiX aria-hidden="true" />
        </button>
      ) : null}

      <span className="coin-search__count">
        {resultCount.toLocaleString("en-US")} results
      </span>
    </div>
  );
}
