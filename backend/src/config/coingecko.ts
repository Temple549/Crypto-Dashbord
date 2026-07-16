import axios, { type AxiosInstance } from "axios";

import { env } from "./env.js";

const headers: Record<string, string> = {
  Accept: "application/json",
};

if (env.COINGECKO_API_KEY) {
  headers["x-cg-demo-api-key"] = env.COINGECKO_API_KEY;
}

export const coingeckoClient: AxiosInstance = axios.create({
  baseURL: env.COINGECKO_BASE_URL,
  timeout: env.REQUEST_TIMEOUT_MS,
  headers,
});
