import { JSX } from "react/jsx-runtime";


export default function Loading(): JSX.Element {
  return (
    <section className="dashboard-page">
      <div className="container loading-state">
        <span className="loading-spinner" aria-label="Loading" />
        <p>Loading dashboard...</p>
      </div>
    </section>
  );
}
