import UserModel from "../Models/User.model";
import bcrypt from "bcryptjs"

export default async function registerUser(userData:{username:string,email:string,password:string}):Promise<string | undefined>{
    try{
        if(await UserModel.findOne({email:userData.email}))
            return `${userData.email} already present in db`
        else{
            const hashedPassword=await bcrypt.hash(userData.password,Number(process.env.SALT) ||15)
            await UserModel.create({...userData,password:hashedPassword})
            return `User created`
        }
    }
    catch(error){
        console.log(error)
    }
}