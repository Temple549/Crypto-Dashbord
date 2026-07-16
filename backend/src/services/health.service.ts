import type { HealthData } from "../types/api.types.js";

export function getHealthData(): HealthData {
  return {
    service: "crypto-dashboard-api",
    environment: process.env.NODE_ENV ?? "development",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  };
}
