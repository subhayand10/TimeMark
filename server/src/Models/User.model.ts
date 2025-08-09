import mongoose from "mongoose";

//instance method of mongoose class
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
});

//static method of mongoose class
const UserModel=mongoose.model("User",UserSchema,"UserCollection")
export default UserModel