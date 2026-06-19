// Address Model
import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    phone: String,
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: {
      type: String,
      default: "India",
    }
  },
  { timestamps: true }
);

export const Address = mongoose.model("Address", addressSchema); 