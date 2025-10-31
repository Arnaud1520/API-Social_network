import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  name: String,
  description: String,
  startDate: Date,
  endDate: Date,
  location: String,
  coverPhoto: String,
  isPrivate: Boolean,

  organizers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  
  group: { type: mongoose.Schema.Types.ObjectId, ref: "Group", default: null }
}, { collection: "events", versionKey: false });

export default mongoose.model("event", EventSchema);
