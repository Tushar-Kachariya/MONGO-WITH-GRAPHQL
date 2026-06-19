import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  productName: {  
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['toy', 'electronics', 'fashion', 'book']
  },
  brand: {
    type: String
  },
  stock: {
    type: Number,
    default: 0
  },
});

export default mongoose.model("Product", ProductSchema);