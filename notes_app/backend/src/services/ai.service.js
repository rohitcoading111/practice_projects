import groq from "../config/ai.config.js";
import {HumanMessage,SystemMessage} from "@langchain/core/messages";


const aiResponse = async (promt) => {
    const {question} = promt;
    const messages = [
        new SystemMessage({
            name:"system",
            content:"you are a helpful assistant that helps users to write notes in a better way."
        }),
        new HumanMessage({
            name:"user",
            content:question
        })
    ]

    const stream = await groq.stream(messages);
    const aimessages = "";

        for await (chunk of stream ){
        aimessages += chunk.content;
    }
    return aimessages;
}