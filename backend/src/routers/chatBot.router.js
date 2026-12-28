import express from "express";
import { askQuestion } from "../controllers/askChatBot.ts";

const router = express.Router();

router.post("/", askQuestion);

export default router
