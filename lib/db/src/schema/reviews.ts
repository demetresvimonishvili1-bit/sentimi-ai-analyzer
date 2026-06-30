import { pgTable, text, serial, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const reviewsTable = pgTable("reviews", {
  id: serial("id").primaryKey(),
  text: text("text").notNull(),
  sentiment: text("sentiment").notNull(), // "positive" | "neutral" | "negative"
  sentimentLabel: text("sentiment_label").notNull(),
  reply: text("reply").notNull(),
  tone: text("tone").notNull(),
  confidence: real("confidence").notNull().default(0.8),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertReviewSchema = createInsertSchema(reviewsTable).omit({ id: true, createdAt: true });
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviewsTable.$inferSelect;
