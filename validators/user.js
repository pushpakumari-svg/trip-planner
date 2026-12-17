import { body} from "express-validators";
import validate from "./validate.js";


export const createUserValidator=[
body('name')
      .notEmpty()
      .withMessage("Name cannot be empty")
      .isAlpha()
      .withMessage("name must contain only alphabets")
      .trim()
      .escape(),
body('email')
      .notEmpty()
      .withMessage("Email cannot be empty")
      .isEmail()
      .withMessage("invalid email format")
      .trim(),
body('address')
      .optional()
      .isAlphanumeric()
      .withMessage("address must contain olny alphanumeric characters")
      .trim()
      .escape(),
body('password')
      .notEmpty()
      .withMessage("Password cannot be empty")
      .isLength({min:9})
      .withMessage("password must be at least 8 characters long"),
validate      


]

export const updateUserValidator=[
body('name')
      .optional()
      .isAlpha()
      .withMessage("name must contain only alphabets")
      .trim()
      .escape(),
body('email')
      .optional()
      .isEmail()
      .withMessage("invalid email format")
      .trim(),
body('address')
      .optional()
      .isAlphanumeric()
      .withMessage("address must contain olny alphanumeric characters")
      .trim()
      .escape(),
body('password')
      .optional()
      .isLenth({min:9})
      .withMessage("password must be at least 8 characters long"),
validate     


]