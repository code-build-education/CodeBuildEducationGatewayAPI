import Joi from "joi";

// Validation for the teacher field
export const teacherValidation = Joi.object({
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    university: Joi.string().required(),
    career: Joi.string().required(),
    city: Joi.string().required(),
    country: Joi.string().required(),
    image : Joi.string().required(),
    socialNetworks: Joi.array().items(
        Joi.object({
            name: Joi.string().required(),
            url: Joi.string().uri().required()
        })
    ).required(),
    activityHistory: Joi.array().items(
        Joi.object({
            date: Joi.date().required(),
            activity: Joi.string().required()
        })
    ).required(),
    friends: Joi.array().items(
        Joi.object({
            id: Joi.string().required(),
            username: Joi.string().required()
        })
    ).required()
});

// Validation for the update teacher field
export const updateTeacherValidation = Joi.object({
    username: Joi.string(),
    phone: Joi.string(),
    university: Joi.string(),
    career: Joi.string(),
    city: Joi.string(),
    country: Joi.string(),
    image: Joi.string(),
    socialNetworks: Joi.array().items(
        Joi.object({
            name: Joi.string(),
            url: Joi.string().uri()
        })
    ),
    activityHistory: Joi.array().items(
        Joi.object({
            date: Joi.date(),
            activity: Joi.string()
        })
    ),
    friends: Joi.array().items(
        Joi.object({
            id: Joi.string(),
            username: Joi.string()
        })
    )
});