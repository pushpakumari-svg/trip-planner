import { Router } from "express";
import { USER_HANDLER } from "./user";
import { Trip_HANDLER } from "./trip";

export const HANDLER = Router();

HANDLER.use("/users",USER_HANDLER);
HANDLER.use("/trips",Trip_HANDLER);