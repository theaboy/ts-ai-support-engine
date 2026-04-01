import { ClassificationResult, DecisionResult } from "../types";

export function generateReply(
  classification: ClassificationResult,
  decision: DecisionResult
): string {
  if (decision.nextAction === "ask_for_clarification") {
    return (
      decision.clarificationQuestion ??
      "Could you provide a few more details about the issue?"
    );
  }

  if (decision.nextAction === "escalate_to_human") {
    return "Your issue appears to need human support. I’m marking it for priority follow-up.";
  }

  switch (classification.category) {
    case "account_access":
      return "I’m sorry you’re having trouble accessing your account. I can help you begin the recovery process.";

    case "billing":
      return "I can help you with your billing issue. Please share any relevant payment or invoice details.";

    case "technical_issue":
      return "I’m sorry you’re experiencing a technical issue. Please describe what happened and any error message you saw.";

    default:
      return "Thanks for your message. I’m here to help and can guide you to the right next step.";
  }
}