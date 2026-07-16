export interface CoinImage {
  thumb: string;
  small: string;
  large: string;
}

export interface CoinMarketValue {
  current_price: Record<string, number>;
  market_cap: Record<string, number>;
  total_volume: Record<string, number>;
  high_24h: Record<string, number>;
  low_24h: Record<string, number>;
  ath: Record<string, number>;
  atl: Record<string, number>;
  circulating_supply: number | null;
  max_supply: number | null;
  total_supply: number | null;
  price_change_percentage_24h: number | null;
}

export interface CoinLinks {
  homepage: string[];
  blockchain_site: string[];
}

export interface CoinDetail {
  id: string;
  symbol: string;
  name: string;
  description: Record<string, string>;
  image: CoinImage;
  market_cap_rank: number | null;
  market_data?: CoinMarketValue;
  genesis_date: string | null;
  links: CoinLinks;
}
