import { notFound } from "next/navigation";

import { CoinDetails } from "../../../components/coin/CoinDetails";
import { fetchCoinDetails } from "../../../services/coin.service";
import { JSX } from "react/jsx-runtime";


interface CoinPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CoinPage({
  params,
}: CoinPageProps): Promise<JSX.Element> {
  const { id } = await params;

  try {
    const coin = await fetchCoinDetails(id);

    return (
      <section className="dashboard-page">
        <div className="container">
          <CoinDetails coin={coin} />
        </div>
      </section>
    );
  } catch {
    notFound();
  }
}
