import express from "express";
import router from "../routes/notes.routes.js";
import cors from "cors";
import aiRoutes from "../routes/ai.routes.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["X-Conversation-Id"]
}));

app.use(express.json());
app.use("/api/notes", router);
app.use("/api/ai", aiRoutes);

export default app;