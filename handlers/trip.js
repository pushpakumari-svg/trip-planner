import { Router } from "express";
import { createTripValidator, updateTripValidator } from "../validators/trip.js";
import { create, deleteById, getAll, getById, updateById } from "../services/trip.js";

export const Trip_HANDLER = Router();
TRIP_HANDLER.post("/", createTripValidator ,async(req,res,next)=>{
  try{
    const trip = await create(req.body);

res.status(201).json(trip);
  }catch(error){
console.log(error);
next(error);
  }
})


TRIP_HANDLER.get("/", async(req,res,next)=>{
  try{
    const trip = await getAll (req.user);

res.status(200).json(trip);
  }catch(error){
console.log(error);
next(error);
  }
})

TRIP_HANDLER.get("/:tripTd", async(req,res,next)=>{
  try{
    const trip = await getById (req.params.tripId,req.user);

res.status(200).json(trip);
  }catch(error){
console.log(error);
next(error);
  }
})


TRIP_HANDLER.patch("/:tripTd",updateTripValidator, async(req,res,next)=>{
  try{
    const trip = await updateById (req.params.tripId,req.user,req.body);

res.status(200).json(trip);
  }catch(error){
console.log(error);
next(error);
  }
})


TRIP_HANDLER.delete("/:tripTd", async(req,res,next)=>{
  try{
    const trip = await deleteById (req.params.tripId,req.user,);

res.status(200).json(trip);
  }catch(error){
console.log(error);
next(error);
  }
})