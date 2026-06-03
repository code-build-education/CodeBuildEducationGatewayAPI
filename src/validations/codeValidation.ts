import Joi from "joi";

// Validation for the code field
export const codeValidation = Joi.object({
  code: Joi.string().required(),
});