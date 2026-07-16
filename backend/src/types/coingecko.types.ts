export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  market_cap_rank: number | null;
  fully_diluted_valuation: number | null;
  total_volume: number | null;
  high_24h: number | null;
  low_24h: number | null;
  price_change_24h: number | null;
  price_change_percentage_24h: number | null;
  market_cap_change_24h: number | null;
  market_cap_change_percentage_24h: number | null;
  circulating_supply: number | null;
  total_supply: number | null;
  max_supply: number | null;
  ath: number | null;
  ath_change_percentage: number | null;
  ath_date: string | null;
  atl: number | null;
  atl_change_percentage: number | null;
  atl_date: string | null;
  roi: {
    times: number;
    currency: string;
    percentage: number;
  } | null;
  last_updated: string;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface TrendingCoin {
  item: {
    id: string;
    coin_id: number;
    name: string;
    symbol: string;
    market_cap_rank: number | null;
    thumb: string;
    small: string;
    large: string;
    slug: string;
    price_btc: number;
    score: number;
    data?: {
      price: number;
      price_change_percentage_24h?: Record<string, number>;
      market_cap: string;
      market_cap_rank: number;
      total_volume: string;
      sparkline: string;
    };
  };
}

export interface TrendingResponse {
  coins: TrendingCoin[];
  nfts: unknown[];
  categories: unknown[];
}

export interface CoinDetail {
  id: string;
  symbol: string;
  name: string;
  asset_platform_id: string | null;
  description: Record<string, string>;
  image: {
    thumb: string;
    small: string;
    large: string;
  };
  market_cap_rank: number | null;
  market_data?: {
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
  };
  genesis_date: string | null;
  links: {
    homepage: string[];
    blockchain_site: string[];
  };
}

export interface ChartResponse {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
}
