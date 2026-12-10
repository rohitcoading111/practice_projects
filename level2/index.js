import express from "express";
import dotenv from "dotenv";
dotenv.config();
import db from "./src/config/db.js"

const port = process.env.PORT || 5000

const app = express();

db();
app.get("/" ,(req,res)=>{
    return res.status(200).json({
        message:"hellow from redis"
    })
})

app.listen(port , ()=>{
    console.log(`server is running on ${port}`);    
})