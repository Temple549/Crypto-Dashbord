"use client";
import { JSX } from "react/jsx-runtime"

interface CoinErrorProps {
  reset: () => void;
}

export default function CoinError({
  reset,
}: CoinErrorProps): JSX.Element {
  return (
    <section className="dashboard-page">
      <div className="container coin-page-error" role="alert">
        <h1>Unable to load this coin</h1>
        <p>The market provider did not return valid details.</p>
        <button className="button button--primary" type="button" onClick={reset}>
          Try again
        </button>
      </div>
    </section>
  );
}
