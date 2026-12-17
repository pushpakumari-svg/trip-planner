
import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    trim:true,
  },
  packed:{
    type:Boolean,
    default:false,
  },
  trip:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Trip",
    required:true,
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
  },
  baggageType:{
    type:String,
  },
  weight:{
    type:Number,
    required:true,
  },
  color:{
    type:String,
  },
},
{
  timestamps:true,
}
)
const baggage = mongoose.model("Baggage",baggageSchema);
export default baggage;