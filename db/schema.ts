import { pgTable, serial, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const salonData = pgTable("salon_data", {
  id: serial().primaryKey(),
  syncCode: text("sync_code").notNull().unique(),
  data: jsonb().notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
