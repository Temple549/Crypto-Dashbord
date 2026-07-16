export const API_PREFIX = "/api";

export const API_ROUTES = {
  health: `${API_PREFIX}/health`,
} as const;

export const DEFAULT_PORT = 5000;
export const DEFAULT_HOST = "localhost";
export const DEFAULT_FRONTEND_URL = "http://localhost:3000";
export const DEFAULT_COINGECKO_BASE_URL =
  "https://api.coingecko.com/api/v3";
export const DEFAULT_REQUEST_TIMEOUT_MS = 10_000;
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 60_000;
export const DEFAULT_RATE_LIMIT_MAX_REQUESTS = 120;
