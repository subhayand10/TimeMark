import { Request,Response } from "express"
import registerUser from "../services/register.service"
const register=async(req:Request,res:Response)=>{
    const message=await registerUser(req.body);
    res.status(200).json({"Status":message})
}
export default register