export type MessageCategory =
  | "general"
  | "account_access"
  | "billing"
  | "technical_issue";

export type MessagePriority = "low" | "medium" | "high";

export type MessageSentiment = "neutral" | "frustrated" | "urgent";

export type NextAction =
  | "respond_directly"
  | "ask_for_clarification"
  | "escalate_to_human";

export interface MessageRequestBody {
  message: string;
}

export interface ClassificationResult {
  category: MessageCategory;
  priority: MessagePriority;
  sentiment: MessageSentiment;
  needsHumanEscalation: boolean;
  confidence: number;
}

export interface DecisionResult {
  nextAction: NextAction;
  clarificationQuestion?: string;
}

export interface MessageAnalysisResponse extends ClassificationResult, DecisionResult {
  suggestedReply: string;
}