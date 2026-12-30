import mongoose from  "mongoose";
const scheduleSchema = new mongoose.Schema({
trip:{
    type:mongoose.Schema.Types.ObjectId,
    ref :"Trip",
    required:true,
},
activity:{
    type:String,
    required:true,
    trim:true,
},
date:{
     type:Date,
     required:true,
},
startTime:{
      type:String,
      required:true,
      trim:true,
},
endTime:{
      type:String,
      required:true,
      trim:true,
},
locatin:{
  type:String,
  required:true,
  trim:true,
},
describe:{
   type:String,
   required:true,
   trim:true,
},
timestamps:true,
  }
);
const schedule = mongoose.model("Schedule",scheduleSchema);
export default Schedule;
