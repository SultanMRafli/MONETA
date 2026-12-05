import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  FRONTEND_ORIGIN: z.url().default("http://localhost:80"),
  TARGETS_DIR: z.string().min(1).default("/app/targets"),
});

export const env = envSchema.parse(process.env);
