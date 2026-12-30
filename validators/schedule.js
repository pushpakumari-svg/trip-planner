import { body } from "express-validator";


export const createScheduleValidator =[
  body("trip")
      .notEmpty()
]