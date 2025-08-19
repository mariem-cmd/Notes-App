import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql", // ✅ au lieu de "pg"
  dbCredentials: {
    url: process.env.DATABASE_URL as string, // ✅ correction du type
  },
});
