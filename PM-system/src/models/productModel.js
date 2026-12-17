import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  name: {
    type: String,
    trim: true,
    minLength: [3, "Name must contain at least 3 characters"],
  },
  description: {
    type: String,
    minLength: [3, "description must contain at least 3 characters"],
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
  },
  category: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },

  image: {
    type: String,
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const Product = mongoose.model("Porduct", productSchema)
export default Product
