
import aiResponse from "../services/ai.service.js";

const getAIResponse = async (req, res) => {
  const { prompt } = req.body;

  try {
    if (!prompt?.question?.trim()) {
      return res.status(400).json({
        message: "Question is required"
      });
    }

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");

    const { conversation, stream } = await aiResponse(prompt);
    res.setHeader("X-Conversation-Id", conversation.id);
    let answer = "";

    for await (const chunk of stream) {
      answer += chunk.content;
      res.write(chunk.content);
    }

    conversation.messages.push(
      { role: "human", content: prompt.question },
      { role: "ai", content: answer }
    );
    await conversation.save();
    res.end();

  } catch (error) {
    console.error("AI Error:", error);

    if (res.headersSent) {
      res.destroy(error);
      return;
    }

    res.status(500).json({
      message: "AI response failed"
    });
  }
};

export default getAIResponse;
