import dotenv from "dotenv"
dotenv.config();

const config = {
    MONGO_URI:process.env.MONGO_URI,
    GROQ_API_KEY:process.env.GROQ_API_KEY,
}

export default config;