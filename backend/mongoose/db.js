import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
let isConnected = false;

export const connectToDb = async () =>{
 if(isConnected){
    return
 }
  try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to db")
  }
  catch(e){
    console.log("Failed to connect" + e)
    process.exit(1);
  }
}