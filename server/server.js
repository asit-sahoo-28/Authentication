import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import AuthRoutes from "./routes/auth.js"


dotenv.config();
connectDB();

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/auth",AuthRoutes);


const PORT=process.env.PORT ||4000;
app.listen(PORT,()=>console.log(`server is runing on port ${PORT}`));

