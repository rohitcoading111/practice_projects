
import Conversation from "../models/conversation.model.js";
import groq from "../config/ai.config.js";
import {
  HumanMessage,
  SystemMessage,
  AIMessage
} from "@langchain/core/messages";

const aiResponse = async (prompt) => {
  const { question, conversationId } = prompt;

  const conversation = await Conversation.findById(conversationId);

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  const chatHistory = conversation.messages.map((msg) => {
    if (msg.role === "human") {
      return new HumanMessage(msg.content);
    }

    return new AIMessage(msg.content);
  });

  const messages = [
    new SystemMessage({
      content: "You are a helpful assistant that helps users write notes better."
    }),
    ...chatHistory,
    new HumanMessage(question)
  ];

  const stream = await groq.stream(messages);

  return stream;
};

export default aiResponse;
