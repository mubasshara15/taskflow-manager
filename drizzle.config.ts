import dotenv from "dotenv"; import { defineConfig } from "drizzle-kit";
dotenv.config({ path: ".env.local" }); dotenv.config();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required. Configure it in .env.local before running Drizzle commands.");
export default defineConfig({ schema: "./src/db/schema.ts", out: "./drizzle", dialect: "postgresql", dbCredentials: { url: process.env.DATABASE_URL } });
