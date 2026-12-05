const AI_API = "http://localhost:3000/api/ai";

export const getAiResponse = async (question, conversationId = null) => {
  try {
    const res = await fetch(`${AI_API}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: {
          question,
          conversationId,
        },
      }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      throw new Error(error?.message || "Failed to fetch AI response");
    }

    // Backend se conversation ID receive karna
    const newConversationId = res.headers.get("X-Conversation-Id");

    return {
      response: res,
      conversationId: newConversationId,
    };

  } catch (error) {
    console.error("AI API Error:", error);
    throw error;
  }
};