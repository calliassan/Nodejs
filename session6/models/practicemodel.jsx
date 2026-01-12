const mongoose = require("mongoose");
const validatorlib = require("validator");
const practiceschema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 100,
    trim: true,
    validate: (value) => {
      return validatorlib.isAlphanumeric(value);
    },
  },
  content: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 100,
  },

  author: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 100,
  },
});

module.exports = mongoose.model("practice", practiceschema);
