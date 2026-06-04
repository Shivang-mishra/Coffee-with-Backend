import connectDB from "./db/index.js";
import  Dotenv  from "dotenv";

connectDB

Dotenv.config({
   path:'./env'
})





/*import mongoose from "mongoose";
import { DB_NAME } from "./constant";
import express from "express"
const app=express()

(async () => {
    try {
      await  mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
      app.on('err',(error)=>{
        console.log('ERR',error);
        throw error


      })
      app.listen(process.env.PORT,()=>{
        console.log(`App id listening on port ${process.env.PORT} `);
        
      })
    } catch (error) {
        console.log("ERROE:",error);
        throw err
    }
})()
    */