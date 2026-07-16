import { JSX } from "react/jsx-runtime";


export default function CoinLoading(): JSX.Element {
  return (
    <section className="dashboard-page">
      <div className="container">
        <div className="coin-page-loading">
          <span className="loading-spinner" aria-label="Loading coin details" />
          <p>Loading coin details...</p>
        </div>
      </div>
    </section>
  );
}
