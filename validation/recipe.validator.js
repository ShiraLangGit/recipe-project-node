const Joi = require("joi");

const recipeJoiSchema = Joi.object({
  name: Joi.string().min(2).required(),
  description: Joi.string().allow(""),
  categories: Joi.array().items(Joi.string()).min(1),
  prepTime: Joi.number().min(1).required(),
  difficulty: Joi.number().min(1).max(5).required(),

  layers: Joi.array()
    .items(
      Joi.object({
        description: Joi.string().required(),
        ingredients: Joi.array().items(Joi.string()).min(1).required(),
      }),
    )
    .min(1)
    .required(),

  instructions: Joi.array().items(Joi.string()).min(1).required(),
  image: Joi.string().uri().allow(""),
  isPrivate: Joi.boolean().default(false),
  addedBy: Joi.string(),
});

module.exports = { recipeJoiSchema };
