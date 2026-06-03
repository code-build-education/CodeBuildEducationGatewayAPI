import Joi from "joi";

// Validation for the login field
export const loginValidation = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});

// Validation for the register field
export const registerValidation = Joi.object({
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    typeProfile: Joi.string().required()
});