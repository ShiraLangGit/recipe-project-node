const Joi = require("joi");

const categoryJoiSchema = Joi.object({
  name: Joi.string().min(2).required(),
  description: Joi.string().allow(""),
});

module.exports = { categoryJoiSchema };
