import { Router } from "express";

import {
  getCoins,
  getTopGainers,
  getTopLosers,
  getTrendingCoins,
} from "../controllers/market.controller.js";

const marketRouter = Router();

marketRouter.get("/coins", getCoins);
marketRouter.get("/trending", getTrendingCoins);
marketRouter.get("/gainers", getTopGainers);
marketRouter.get("/losers", getTopLosers);

export default marketRouter;
