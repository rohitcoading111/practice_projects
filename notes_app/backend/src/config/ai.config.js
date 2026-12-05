import config from "./config.js";
import { ChatGroq } from "@langchain/groq";

const groq = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: config.GROQ_API_KEY,
  temperature: 0.2,
});

export default groq;