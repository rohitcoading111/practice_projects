import mongoose, { mongo } from "mongoose"
import dotenv from "dotenv"
dotenv.config();

const db  = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("db connection successfully");
    } catch (error) {
        console.log("error",error);
    }
}

export default db;