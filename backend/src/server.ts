import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, env.HOST, () => {
  console.log(
    `Crypto Dashboard API running at http://${env.HOST}:${env.PORT}`,
  );
});

function shutdown(signal: string): void {
  console.log(`${signal} received. Shutting down server...`);

  server.close((error?: Error) => {
    if (error) {
      console.error("Server shutdown failed:", error);
      process.exit(1);
    }

    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
