import mongoose from "mongoose";

const CarpoolSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  departurePlace: String,
  departureTime: String,
  price: Number,
  seats: Number,
  maxDelayMinutes: Number
}, { collection: "carpools", versionKey: false });

export default mongoose.model("carPool", CarpoolSchema);
