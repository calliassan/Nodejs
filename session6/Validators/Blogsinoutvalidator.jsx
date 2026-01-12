const Joi = require("joi");

const practiceJoiSchema = Joi.object({
  title: Joi.string()
    .pattern(/^[a-zA-Z0-9 ]+$/)
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.pattern.base": "Title must be alphanumeric (spaces allowed)",
      "string.empty": "Title is required",
      "string.min": "Title must be at least 3 characters",
      "string.max": "Title must be at most 100 characters",
    }),

  content: Joi.string().min(3).max(100).required().messages({
    "string.empty": "Content is required",
    "string.min": "Content must be at least 3 characters",
    "string.max": "Content must be at most 100 characters",
  }),

  author: Joi.string().min(3).max(100).required().messages({
    "string.empty": "Author is required",
    "string.min": "Author must be at least 3 characters",
    "string.max": "Author must be at most 100 characters",
  }),
});

function validatebloginput(inputpayload) {
  return practiceJoiSchema.validate(inputpayload);
}

module.exports = { practiceJoiSchema, validatebloginput };
