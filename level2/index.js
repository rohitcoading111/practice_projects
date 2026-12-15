import express from "express";
import dotenv from "dotenv";
dotenv.config();
import db from "./src/config/db.js"
import userModel from "./src/models/user.model.js"
import Redis from "ioredis";
import mongoose from "mongoose";

const port = process.env.PORT || 5000

const app = express();

const redis = new Redis(process.env.REDIS_URL);


app.use(express.json())

db();
app.get("/" ,(req,res)=>{
    return res.status(200).json({
        message:"hellow from redis"
    })
})

app.post("/create" , async (req,res)=>{
    const {name,email,password} = req.body;
    const user  = await userModel.create({
        name,
        email,
        password
    });

    return res.json(user);
    
})

app.get("/get" ,async (req,res)=>{
    const user =await userModel.find({});

    return res.json(user);
})

app.get("/redis" ,async (req,res)=>{
    const cache = await redis.get("user:all");
    if(cache){
        return res.json(cache);
    }
    const data = await userModel.find({});
    await redis.set("user:all", JSON.stringify(data));

    return res.json(data);
  
})

app.listen(port , ()=>{
    console.log(`server is running on ${port}`);    
})