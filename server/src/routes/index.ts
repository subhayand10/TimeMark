import healthchecks from "./healthchecks.route"
import register from "./register.route";
import login from "./login.route";
import {Express} from "express"

export default function mountRoutes(app:Express){
/*all mounting of routes goes here
*
*
*/
app.use("/",healthchecks)
app.use("/register",register)
app.use("/login",login)
}