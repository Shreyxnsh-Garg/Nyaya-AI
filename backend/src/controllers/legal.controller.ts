import { Request, Response } from "express";

export async function legalIntake(req: Request, res: Response) {
  const { language, message } = req.body;

  if (!message) {
    return res.status(400).json({
      success: false,
      error: "Message is required",
    });
  }

  return res.json({
    success: true,
    stage: "intake",
    language,
    originalMessage: message,

    aiResponse:
      "AI placeholder. This will later use Sarvam AI to understand the user's issue in any Indian language.",

    nextStep: "Collect additional details",
  });
}