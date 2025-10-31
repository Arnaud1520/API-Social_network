import mongoose from "mongoose";

const AlbumSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  title: String,
}, { collection: "albums", versionKey: false });

export default mongoose.model("album", AlbumSchema);
