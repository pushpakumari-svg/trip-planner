
import { body } from "express-validator";
import { isDate } from "node:util/types";

export const createTripValidator = [
     body('title')
          .notEmpty()
          .withMessage("Title can not be empty.")
          .isString()
          .withMessage("Title must be string")
          .trim()
          .escape(),
     body('description')
          .notEmpty()
          .withMessage("Title can not be empty.")
          .isString()
          .withMessage("Title must be string")
          .trim()
          .escape(),
     body('startDate')
          .notEmpty()
          .withMessage("start date can not be empty")
          .isDate()
          .withMessage("Must be a Date,"),
     body('endDate')
          .notEmpty()
          .withMessage("End date can not be empty")
          .isDate()
          .withMessage("Must be a Date,"),
     body('destination')
          .notEmpty()
          .withMessage("Destination can not be empty")
          .isArray()
          .withMessage("Destination must be an array"),
     validate
]

export const updateTripValidator = [
     body('title')
          .optional()
          .isString()
          .withMessage("Title must be string")
          .trim()
          .escape(),
     body('description')
          .optional()
          .isString()
          .withMessage("Title must be string")
          .trim()
          .escape(),
     body('startDate')
          .optional()
          .isDate()
          .withMessage("Must be a Date,"),
     body('endDate')
          .optional()
          .isDate()
          .withMessage("Must be a Date,"),
     body('destination')
          .optional()
          .isArray()
          .withMessage("Destination must be an array"),
     validate
]   