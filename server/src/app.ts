import dotenv from "dotenv"
import path from "path"
import express from "express"
import healthchecks from "./routes/healthchecks.route";
import mountRoutes from "./routes";
import connectToDb from "./db";


dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app=express()

app.use(express.json())
//mount all Routes in this file
mountRoutes(app)

app.listen(process.env.PORT||3000,()=>{
    console.log(`App started at ${process.env.PORT||3000}`)
    connectToDb()
})



