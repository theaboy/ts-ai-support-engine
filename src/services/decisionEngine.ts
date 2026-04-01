import { ClassificationResult, DecisionResult } from "../types";

export function decideNextAction(result: ClassificationResult): DecisionResult {
  if (result.needsHumanEscalation && result.sentiment === "urgent") {
    return {
      nextAction: "escalate_to_human",
    };
  }

  if (result.confidence < 0.7 || result.category === "general") {
    return {
      nextAction: "ask_for_clarification",
      clarificationQuestion:
        "Could you share a bit more detail so I can better understand the issue?",
    };
  }

  return {
    nextAction: "respond_directly",
  };
}