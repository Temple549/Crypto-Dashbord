import { z } from "zod";

export const coinIdParamsSchema = z.object({
  id: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/i, "Invalid coin identifier."),
});

export const chartQuerySchema = z.object({
  days: z
    .enum(["1", "7", "30", "90", "365"])
    .optional()
    .default("1"),
});
