import { body } from "express-validator";


export const createBaggageValidator=[
  body('name')
      .notEmpty()
      .withMessage("Name can not be empty")
      .isString()
      .withMessage("Name must be a string")
      .isLength({min:3})
      .withMessage("Length must be at least 3 character")
      .trim()
      .escape(),
  body('packed')
      .optional()
      .isBoolean()
      .withMessage("Must be either true or false "),
  body('trip')
      .optional()
        

]