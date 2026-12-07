import { neon } from "@neondatabase/serverless"; import { drizzle } from "drizzle-orm/neon-http"; import * as schema from "./schema";
// A non-routable placeholder lets Next.js collect route metadata during builds.
// All runtime database operations still require a real DATABASE_URL.
const url=process.env.DATABASE_URL ?? "postgresql://build:build@localhost/taskflow";
const sql=neon(url); export const db=drizzle(sql,{schema});
