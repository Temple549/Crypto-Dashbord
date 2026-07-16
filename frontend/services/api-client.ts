import axios from "axios";

import { DEFAULT_API_BASE_URL } from "../constants/app.constants";

const apiClient = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL,
  timeout: 10_000,
  headers: {
    Accept: "application/json",
  },
});

export default apiClient;
