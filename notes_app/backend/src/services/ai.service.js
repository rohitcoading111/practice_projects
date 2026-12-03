
import groq from "../config/ai.config.js";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const aiResponse = async (prompt) => {
  const { question } = prompt;

  const messages = [
    new SystemMessage({
      content: "You are a helpful assistant that helps users write notes better."
    }),
    new HumanMessage({
      content: question
    })
  ];

  const stream = await groq.stream(messages);

  return stream;
};

export default aiResponse;
