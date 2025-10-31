import mongoose from 'mongoose';


const ShoppingItemSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  name: String,
  quantity: String,
  arrivalTime: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { collection: "shopping", versionKey: false });

export default mongoose.model("shoppingItem", ShoppingItemSchema);
