const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Category" }],
  prepTime: { type: Number, required: true },
  difficulty: { type: Number, min: 1, max: 5 },
  dateAdded: { type: Date, default: Date.now },
  layers: [
    {
      description: String,
      ingredients: [String],
    },
  ],
  instructions: [String],
  image: { type: String },
  isPrivate: { type: Boolean, default: false },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("Recipe", recipeSchema);
