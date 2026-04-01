import { ClassificationResult } from "../types";

export function classifyMessage(message: string): ClassificationResult {
  const normalizedMessage = message.toLowerCase();

  let category: ClassificationResult["category"] = "general";
  let priority: ClassificationResult["priority"] = "low";
  let sentiment: ClassificationResult["sentiment"] = "neutral";
  let confidence = 0.5;

  if (
    normalizedMessage.includes("password") ||
    normalizedMessage.includes("login") ||
    normalizedMessage.includes("account")
  ) {
    category = "account_access";
    priority = "high";
    confidence = 0.9;
  } else if (
    normalizedMessage.includes("payment") ||
    normalizedMessage.includes("refund") ||
    normalizedMessage.includes("bill")
  ) {
    category = "billing";
    priority = "medium";
    confidence = 0.85;
  } else if (
    normalizedMessage.includes("error") ||
    normalizedMessage.includes("bug") ||
    normalizedMessage.includes("not working")
  ) {
    category = "technical_issue";
    priority = "medium";
    confidence = 0.8;
  }

  if (
    normalizedMessage.includes("can't") ||
    normalizedMessage.includes("cant") ||
    normalizedMessage.includes("not working") ||
    normalizedMessage.includes("frustrated")
  ) {
    sentiment = "frustrated";
  }

  if (
    normalizedMessage.includes("urgent") ||
    normalizedMessage.includes("asap") ||
    normalizedMessage.includes("immediately")
  ) {
    sentiment = "urgent";
    priority = "high";
  }

  return {
    category,
    priority,
    sentiment,
    needsHumanEscalation: priority === "high",
    confidence,
  };
}