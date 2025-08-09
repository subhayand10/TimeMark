import { NextFunction, Request,Response } from "express";
import {z} from "zod"

export default function UserValidation(UserSchema: z.ZodObject<any, any>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userData = req.body;
    try{
        UserSchema.parse(userData)
        next()  
    }
    catch(error){
        res.status(400).json({ status: "Data not matching with Zod Schema" });
    }
  };
}