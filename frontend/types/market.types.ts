export interface MarketCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  total_volume: number | null;
  price_change_percentage_24h: number | null;
  market_cap_rank: number | null;
  circulating_supply: number | null;
  max_supply: number | null;
  sparkline_in_7d?: {
    price: number[];
  };
  last_updated: string;
}

export interface MarketOverviewData {
  totalMarketCap: number;
  totalVolume: number;
  btcDominance: number;
  ethDominance: number;
  marketChange: number;
  trendingCoinsCount: number;
}

export interface TrendingCoinItem {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  large: string;
  marketCapRank: number | null;
  priceBtc: number;
  score: number;
  priceChangePercentage24h: number | null;
}
