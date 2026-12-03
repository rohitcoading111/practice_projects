import config from "./config.js";
import { ChatGroq } from "@langchain/groq";

const groq = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  apiKey: config.GROQ_API_KEY,
  temperature: 0.2,
});

export default groq;