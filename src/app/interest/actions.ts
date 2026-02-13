"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

/** Cast a vote. Uses a fingerprint to prevent duplicate votes from the same browser. */
export async function castVote(fingerprint: string) {
  // Check if this fingerprint already voted
  const existing = await db.vote.findFirst({
    where: { fingerprint },
  });

  if (existing) {
    return { success: false, alreadyVoted: true };
  }

  await db.vote.create({
    data: { fingerprint },
  });

  revalidatePath("/interest");
  return { success: true, alreadyVoted: false };
}

/** Get total vote count */
export async function getVoteCount() {
  return db.vote.count();
}

/** Submit feedback */
export async function submitFeedback(formData: FormData) {
  const name = (formData.get("name") as string)?.trim() || "Anonymous";
  const message = (formData.get("message") as string)?.trim();

  if (!message || message.length < 3) {
    return { success: false, error: "Feedback must be at least 3 characters." };
  }

  if (message.length > 1000) {
    return { success: false, error: "Feedback must be under 1000 characters." };
  }

  await db.feedback.create({
    data: { name, message },
  });

  revalidatePath("/interest");
  return { success: true };
}

/** Get all feedback, newest first */
export async function getFeedback() {
  return db.feedback.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
}

