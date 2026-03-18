const Joi = require("joi");

const userJoiSchema = Joi.object({
  username: Joi.string().min(2).max(30).required(),
  password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{6,30}$")).required(),
  email: Joi.string().email().required(),
  address: Joi.string().allow(""),
  role: Joi.string().valid("admin", "registered").default("registered"),
});

module.exports = { userJoiSchema };
