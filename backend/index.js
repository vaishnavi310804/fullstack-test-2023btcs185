import express from "express"
import dotenv from "dotenv";
import db from "./config/db.js"
import cors from 'cors'
import testRoutes from "./routes/testRoutes.js"

dotenv.config();

const app=express();
app.use(cors());

const PORT = process.env.PORT || 5000;
app.use(express.json())
db();
app.use(cors())
app.use('/',testRoutes)
app.listen(PORT,()=>{
    console.log("server is running",PORT)
})
