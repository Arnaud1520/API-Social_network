import mongoose from "mongoose";

const PhotoCommentSchema = new mongoose.Schema({
  photo: { type: mongoose.Schema.Types.ObjectId, ref: "Photo" },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  comment: String
}, { collection: "photo_comments", versionKey: false });

export default mongoose.model("photoComment", PhotoCommentSchema);
