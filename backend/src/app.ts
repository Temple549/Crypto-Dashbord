import cors from "cors";
import express, { type Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import chartRouter from "./routes/chart.routes.js";
import coinRouter from "./routes/coin.routes.js";
import marketRouter from "./routes/market.routes.js";


import { env } from "./config/env.js";
import { API_PREFIX } from "./constants/api.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";
import healthRouter from "./routes/health.routes.js";

const app: Express = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.FRONTEND_URL,
    methods: ["GET", "OPTIONS"],
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false }));

app.use(
  rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: env.RATE_LIMIT_MAX_REQUESTS,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
      statusCode: 429,
    },
  }),
);

if (env.NODE_ENV !== "test") {
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
}

app.use(API_PREFIX, healthRouter);
app.use(API_PREFIX, healthRouter);
app.use(API_PREFIX, marketRouter);
app.use(API_PREFIX, coinRouter);
app.use(API_PREFIX, chartRouter);


app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
