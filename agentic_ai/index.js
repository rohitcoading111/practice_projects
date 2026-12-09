// 1. Zaroori packages import karna
import express from 'express' // Web server aur API banane ke liye
import dotenv from "dotenv"; // .env file se secret API keys padhne ke liye
dotenv.config(); // .env file ko activate kiya

import { ChatGoogle } from "@langchain/google"; // Google Gemini AI model use karne ke liye
import { tool } from "@langchain/core/tools"; // AI ke liye custom tools banane ke liye
import { ToolNode } from "@langchain/langgraph/prebuilt"; // Tools ko execute (run) karne wala node
import { interrupt, MessagesAnnotation, START, StateGraph,StateSchema } from "@langchain/langgraph"; // AI ka workflow (Graph) banane ke liye
import { z } from "zod"; // Input validation ke liye (taaki AI sahi format mein data bheje)

import {MongoClient} from "mongodb"
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";

// 2. Express server setup
const app = express();
const port = process.env.PORT || 3000; // Port number set kiya (default 3000)

app.use(express.json()); // Server ko JSON data samajhne ke layak banaya

const client = new MongoClient(process.env.MONGO_URI);

const checkpointer = new MongoDBSaver({client})

// // Tool 1: Email bhejne ka tool
// // const tool1 = tool(
// //     ({ email, content }) => {
// //         // Yahan asli email bhejne ka code (jaise Nodemailer) lagaya ja sakta hai
// //         console.log(`Sending email to ${email} with content: ${content}`);
// //         return `Email sent successfully to ${email}`;
// //     },
// //     {
// //         name: "email_send_tool", // Tool ka naam (bina space ke)
// //         description: "Use this tool to send an email", // AI ise padh kar samajhta hai ki yeh tool kab chalana hai
// //         schema: z.object({
// //             email: z.string().describe("Receiver's email address"),
// //             content: z.string().describe("Main content for sending in the email")
// //         })
// //     }
// // );

// // Tool 2: Do numbers ko jodne ka tool
// // const tool2 = tool(
// //     ({ a, b }) => {
// //         const sum = a + b;
// //         return `The addition of ${a} and ${b} is ${sum}`; // Asli calculation return ki
// //     },
// //     {
// //         name: "addition_tool", // FIX: Tool ke naam se space hataya
// //         description: "Use this tool for addition of two numbers",
// //         schema: z.object({
// //             a: z.number().describe("First number"),
// //             b: z.number().describe("Second number")
// //         })
// //     }
// // );

// // Saare tools ko ek array (list) mein rakha
// // const tools = [tool1, tool2];

// // 4. AI Model aur ToolNode setup karna
// // const model = new ChatGoogle({
// //     model: "gemini-3.5-flash-lite",
// //     apiKey: process.env.GOOGLE_API_KEY // .env file se Google API key uthayega
// // }).bindTools(tools); // Model ko bataya ki uske paas yeh tools hain

// // const toolNode = new ToolNode(tools); // LangGraph ka node jo tools ko chalayega

// // 5. Agent aur Decision Logic (AI ka dimaag)

// // Agent Node: Yeh chat history ko Gemini model ke paas bhejta hai
// const agent = async (state) => {
//     const result = await model.invoke( state.messages);

//     // FIX: Curly braces {result} ki jagah square brackets [result] lagaya
//     return {
//         messages: [result]
//     };
// };

// // Router Function: Yeh decide karta hai ki aage tool chalana hai ya jawab khatam karna hai
// const shouldContinue = async (state) => {
//     const lastMessage = state.messages[state.messages.length - 1];

//     // FIX: 'tool_callss' ki spelling theek ki aur '?' lagaya taaki error na aaye
//     if (lastMessage.tool_calls && lastMessage.tool_calls.length > 0) {
//         return "tool_node"; // Agar AI ne tool call kiya hai toh tool_node par bhejo
//     } else {
//         // FIX: "__end__" ke andar se extra space hataya
//         return "__end__"; // Agar seedha jawab mil gaya hai toh workflow khatam karo
//     }
// };

// // 6. LangGraph Workflow (Flowchart) banana
// const graph = new StateGraph(MessagesAnnotation)
//     .addNode("agent", agent) // 'agent' station joda
//     .addNode("tool_node", toolNode) // 'tool_node' station joda
//     .addEdge("__start__", "agent") // Start hote hi sabse pehle 'agent' ke paas jao
//     .addConditionalEdges("agent", shouldContinue) // Agent ke baad 'shouldContinue' rasta decide karega
//     .addEdge("tool_node", "agent") // Tool chalne ke baad result wapas 'agent' ko do
//     .compile({checkpointer}); // Poore graph ko lock karke chalne ke liye taiyar kiya

const customState = new StateSchema({
    prompt:z.string(),
    approvel_required : z.boolean(),
    aiResponse:z.string(),
    approved:z.boolean(),
    result:z.string()
})


 const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY // .env file se Google API key uthayega
 }) // Model ko bataya ki uske paas yeh tools hain

const agent =async(state)=>{
    const result = await model.invoke([
       {
        role:"system",
        content:`you are helpful assistant.
        if the user is greeting or asking a normal question,
        respond normally and set approvel_required to false .

        if the request requires a sensitive action,such as sending email or deleting a file,
        set approvel_required to true .

        return JSON with : {
            "response" : "your response",
            "approvel_required":true or false
        }
        `
       },
       {
        role:"user",
        content:"state.prompt"
       }
    ])

    const data =  JSON.parse(result.content);
    return {
        aiResponse:data.response,
        approvel_required:data.approvel_required
    }
}

const approvel_node = async(state)=>{
    const ans = interrupt({
        message:"do you approve this action",
        prompt:state.prompt,
        aiResponse:state.aiResponse
    });

    return {
        approved:String(ans).trim().toLowerCase()=="yes"
    }
}

const action_node = async(state)=>{
    if(state.approved ){
        return {
            result : `approve ${state.aiResponse}`
        }
    }

    return {
        result: "action resulted by human"
    }
}

const shouldContinue = async(state)=>{
    if(state.approvel_required === true){
        return "approvel_node"
    }
    else {
        return "__end__"
    }
}
const graph = new StateGraph(customState)
.addNode("agent",agent)
.addNode("approvel_node",approvel_node)
.addNode("action_node",action_node)
.addEdge("__start__", "agent")
.addConditionalEdges("agent",shouldContinue)
.addEdge("approvel_node",action_node)
.addEdge("action_node","__end__")
.compile({checkpointer})



app.post("/chat",async(req,res)=>{
    const {prompt} = req.body;
    const 
})

// Server ko start kiya
app.listen(port, () => {
    console.log("Server started at port", port);
});
