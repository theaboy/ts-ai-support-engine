import { Router, Request, Response } from "express";
import { classifyMessage } from "../services/classifier";
import { decideNextAction } from "../services/decisionEngine";
import { generateReply } from "../services/replyGenerator";
import { MessageAnalysisResponse, MessageRequestBody } from "../types";

const router = Router();

router.post(
  "/",
  (
    req: Request<{}, {}, MessageRequestBody>,
    res: Response<MessageAnalysisResponse | { error: string }>
  ) => {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: 'The request body must include a "message" field of type string.',
      });
    }

    const classification = classifyMessage(message);
    const decision = decideNextAction(classification);
    const suggestedReply = generateReply(classification, decision);

    return res.json({
      ...classification,
      ...decision,
      suggestedReply,
    });
  }
);

export default router;