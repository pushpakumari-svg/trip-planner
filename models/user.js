import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name:{
    type:string,
    required:true,
    triM:true,
  },
  email:{
    type: string,
    required:true,
    trim:true,
    unique: true,
  },
  address:{
    type:string,
  },
  password:{
    type:string,
    required:true,
  }
})
const User = mongoose.model("User",userSchema);
export default User;