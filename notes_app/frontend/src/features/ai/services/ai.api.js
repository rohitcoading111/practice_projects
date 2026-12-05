const AI_API = "http://localhost:3000/api/ai";

export const getAiResponse  = async (prompt) => {
    try {
        const res = await api.fetch(`${AI_API}/chat`,{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify({prompt})
        })
        if(!res.ok){
            throw new Error("Failed to fetch AI response");
        }
        return res;
    }
    catch(error) {
          console.error("AI API Error:", error);
          throw error;
    }
}
