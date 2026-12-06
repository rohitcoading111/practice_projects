import express from "express"
import dotenv from "dotenv"
dotenv.config()
import { ChatGoogle } from "@langchain/google";
import { TavilySearch } from "@langchain/tavily";
import {context, createAgent, HumanMessage, tool} from "langchain"
import { ToolNode } from "@langchain/langgraph/prebuilt";
import z, { email } from "zod";
import { MessagesAnnotation, messagesDeltaReducer, StateGraph } from "@langchain/langgraph";

const app = express();


const port = process.env.PORT || 3000


app.use(express.json())


const tool1 = tool(
    ({email,content})=>{
        return `email sent successfully`;
    },
    {
        name:"email_send_tool",
        description:"use this tool to send email",
        schema:z.object({
            email:z.string().describe("sender email"),
            content:z.string().describe("main content for sending")
        })
    }
)


const tool2 = tool(
    ({a,b})=>{
        return `addition of a + b`;
    },
    {
        name : "addition tool",
        description:"use this tool from addition",
        schema:z.object({
            a:z.number(),
            b:z.number()
        })
    }
)


const tools = [tool1, tool2];

const model = new ChatGoogle("gemini-2.5-flash").bindTools(tools);
const toolNode = new ToolNode(tools);

const agent = async (state)=> {
    const result = await model.invoke(
        state.messages
    )

    return{
        messages:{result}
    }
}