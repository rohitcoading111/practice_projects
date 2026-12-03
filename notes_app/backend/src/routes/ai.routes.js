
import { Router } from "express";
import getAIResponse from "../controller/ai.controller.js";

const router = Router();

router.post("/chat", getAIResponse);

export default router;
