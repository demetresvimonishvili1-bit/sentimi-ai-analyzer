import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, reviewsTable } from "@workspace/db";
import {
  AnalyzeReviewBody,
  SaveReviewBody,
  DeleteReviewParams,
} from "@workspace/api-zod";
import { analyzeSentiment, generateReply } from "../lib/sentiment.js";

const router: IRouter = Router();

// POST /reviews/analyze
router.post("/reviews/analyze", async (req, res): Promise<void> => {
  const parsed = AnalyzeReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { text, tone } = parsed.data;
  const result = analyzeSentiment(text);
  const reply = generateReply(result.sentiment, tone as "diplomatic" | "empathetic" | "friendly");

  res.json({
    sentiment: result.sentiment,
    sentimentLabel: result.sentimentLabel,
    confidence: result.confidence,
    reply,
    keywords: result.keywords,
  });
});

// GET /reviews
router.get("/reviews", async (_req, res): Promise<void> => {
  const reviews = await db
    .select()
    .from(reviewsTable)
    .orderBy(desc(reviewsTable.createdAt));
  res.json(reviews);
});

// POST /reviews
router.post("/reviews", async (req, res): Promise<void> => {
  const parsed = SaveReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [review] = await db.insert(reviewsTable).values(parsed.data).returning();
  res.status(201).json(review);
});

// DELETE /reviews/:id
router.delete("/reviews/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteReviewParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(reviewsTable)
    .where(
      (await import("drizzle-orm")).eq(reviewsTable.id, params.data.id)
    )
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Review not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
