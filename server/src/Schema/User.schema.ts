import {z} from "zod"

export const UserRegistrationSchema=z.object({
    username:z.string().max(10),
    email:z.string().email(),
    password:z.string().min(2,"Password must be atleast 2 characters long")
})

export const UserLoginSchema = z.object({
  username: z.string().max(10),
  password: z.string().min(2, "Password must be atleast 2 characters long"),
});