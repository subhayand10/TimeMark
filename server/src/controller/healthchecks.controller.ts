import { Request,Response } from "express"
const healthchecks=(req:Request,res:Response)=>{
    res.json({"Status":"Running"})
}
export default healthchecks