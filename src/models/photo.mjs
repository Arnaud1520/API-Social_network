import mongoose from "mongoose";

const PhotoSchema = new mongoose.Schema({
  album: { type: mongoose.Schema.Types.ObjectId, ref: "Album" },
  url: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { collection: "photos", versionKey: false });

export default mongoose.model("photo", PhotoSchema);
