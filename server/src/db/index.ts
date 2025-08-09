import mongoose from "mongoose"

export default async function connectToDb(){
try{
    await mongoose.connect("mongodb://localhost:27017/timeMarkDb");
    console.log("Connected to Docker mongoDB")
}
catch(error){
    console.log(error)
}
}