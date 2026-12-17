import mongoose from "mongoose";
const tripSchema = new mongoose.Schema({
  destination:{
    type:string,
    required:true,
    trim:true,
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
  },
  startDate:{
    type:Date,
    required:true,
  },
  endDate:{
    type:Date,
    required:true,
  },
  describe:{
    type:String,
    required:true,
    trim:true,
  },
  title:{
    type:String,
    required:true,
    trim:true,
  },
  
},
{
    timestamps:true,
  }
)
const trip = mongoose.model("Trip",tripSchema);
export default trip;
