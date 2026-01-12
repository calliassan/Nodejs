const mongoose = require("mongoose");
const validatorlib = require("validator");
const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 100,
    validate: (value) => {
      return validatorlib.isAlpha(value);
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

module.exports = mongoose.model("Blog", blogSchema);
