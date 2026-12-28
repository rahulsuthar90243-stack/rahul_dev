import type { Request, Response } from "express";
import generateContent from "../chatBotServer/generateContext.ts";
import aboutRAG from "../chatBotServer/aboutRAG.ts";

export const askQuestion = async (req: Request, res: Response): Promise<void> => {
  try {
    const question = typeof req.body?.question === "string"
      ? req.body.question.trim()
      : "";

    if (!question) {
      res.status(400).json({ success: false, message: "Please ask a question" });
      return;
    }

    const normalizedQuestion = question.toLowerCase().replace(/[.,!?]+/g, " ").trim();
    if (/^(hi+|hello|hey|yo|namaste)( there)?$/.test(normalizedQuestion)) {
      res.status(200).json({
        success: true,
        answer: "Hi! I'm Kiyut AI. Ask me anything about Rahul or this portfolio.",
      });
      return;
    }

    const answer = await generateContent(aboutRAG, question);
    res.status(200).json({ success: true, answer });
  } catch (error) {
    console.error("Ask error:", error);
    if (error instanceof Error && error.message === "GOOGLE_API_KEY is not configured") {
      res.status(503).json({ success: false, message: "The chat assistant is not configured yet." });
      return;
    }

    const errorDetails = error && typeof error === "object"
      ? error as { status?: unknown; statusCode?: unknown; code?: unknown }
      : {};
    const providerStatus = Number(errorDetails.status ?? errorDetails.statusCode ?? errorDetails.code);

    if (providerStatus === 429) {
      res.status(429).json({
        success: false,
        message: "The AI service is busy. Please wait a moment and try again.",
      });
      return;
    }

    if (providerStatus === 401 || providerStatus === 403) {
      res.status(503).json({
        success: false,
        message: "The AI service credentials need to be checked on the backend.",
      });
      return;
    }

    res.status(502).json({
      success: false,
      message: "The AI service could not generate a reply. Please try again shortly.",
    });
  }
};
