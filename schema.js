
const Joi = require("joi");

const productSchema = Joi.object({
    product: Joi.object({
        name: Joi.string().required(),

        description: Joi.string().required(),

        price: Joi.number().required().min(0),

     category: Joi.string()
    .valid("Salwar Suit", "Farshi", "Lehenga", "Garara")
    .required(),

        images: Joi.string().allow("", null),

        sizes: Joi.string().required(),

        stock: Joi.string().valid("true", "false").required(),

        isFeatured: Joi.boolean(),

        isActive: Joi.boolean()

    }).required()
});

module.exports = { productSchema };

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number()
            .required()
            .min(1)
            .max(5),

        comment: Joi.string()
            .required()
            .trim()
    }).required()
});

