import { body } from "express-validator.js";
import validate from "./validate.js";


export const createBaggageValidator = [
    body('name')
        .notEmpty()
        .withMessage("Name can not be empty")
        .isString()
        .withMessage("Name must be a string")
        .isLength({ min: 3 })
        .withMessage("Length must be at least 3 character")
        .trim()
        .escape(),
    body('packed')
        .optional()
        .isBoolean()
        .withMessage("must be either true or false"),
    body('trip')
        .notEmpty()
        .withMessage("Trip is required")
        .isMongoId()
        .withMessage("Invalid trip ID"),
    body('user')
        .notEmpty()
        .withMessage("Baggage type must be a string")
        .trim(),

    body('baggageType')
        .optional()
        .isString()
        .withMessage("Baggae type must be string")
        .trim(),

    body('weight')
        .notEmpty()
        .withMessage("weight must be a valid positive number ")
        .isFloat({ min: 0 })
        .withMessage("Weight must be a valid positive number")
        .toFloat(),

    body('color')
        .optional()
        .isString()
        .withMessage("Color must be a String ")
        .trim(),
];

export const updateBaggaeValidator = [
    body('name')
        .optional()
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 character")
        .escape(),
    body('packed')
        .optional()
        .isBoolean()
        .withMessage("Must be either true or false "),
    body('trip')
        .optional()
        .isMongoId()
        .withMessage("Invalid trip ID"),
    body('user')
        .optional()
        .isMongoId()
        .withMessage("Invalid user ID"),
    body('baggageType')
        .optional()
        .isString()
        .withMessage("Baggage type must be string")
        .trim(),
    body('weight')
        .optional()
        .isFloat({ min: 0 })
        .withMessage("weight must be a valid positive number")
        .toFloat(),
    body('color')
        .optional()
        .isString()
        .withMessage("Color must be a string")
        .trim(),

];