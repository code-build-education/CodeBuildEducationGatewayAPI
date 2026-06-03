import Joi from "joi";

// Validation for the student field
export const studentValidation = Joi.object({
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    university: Joi.string().required(),
    career: Joi.string().required(),
    city: Joi.string().required(),
    country: Joi.string().required(),
    currentLevel: Joi.string().required(),
    currentPoints: Joi.number().required(),
    image : Joi.string().required(),
    socialNetworks: Joi.array().items(
        Joi.object({
            name: Joi.string().required(),
            url: Joi.string().uri().required()
        })
    ).required(),
    learningProgress: Joi.array().items(
        Joi.object({
            course: Joi.string().required(),
            progress: Joi.number().required()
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
    ).required(),
    listExercises: Joi.array().items(
        Joi.object({
            id: Joi.string().required(),
            title: Joi.string().required(),
            status: Joi.string().required()
        })
    ).required()
});

// Validation for the update student field
export const updateStudentValidation = Joi.object({
    username: Joi.string(),
    phone: Joi.string(),
    university: Joi.string(),
    career: Joi.string(),
    city: Joi.string(),
    country: Joi.string(),
    currentLevel: Joi.string(),
    currentPoints: Joi.number(),
    image: Joi.string(),
    socialNetworks: Joi.array().items(
        Joi.object({
            name: Joi.string(),
            url: Joi.string().uri()
        })
    ),
    learningProgress: Joi.array().items(
        Joi.object({
            course: Joi.string(),
            progress: Joi.number()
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
    ),
    listExercises: Joi.array().items(
        Joi.object({
            id: Joi.string(),
            title: Joi.string(),
            status: Joi.string()
        })
    )
});