import mongoose from "mongoose";

const GroupSchema = new mongoose.Schema({
  name: String,
  description: String,
  icon: String,
  coverPhoto: String,
  type: { type: String, enum: ["public", "private", "secret"] },
  allowMemberPosts: Boolean,
  allowMemberEvents: Boolean,
  
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  admins: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
}, { collection: "groups", versionKey: false });

export default mongoose.model("group", GroupSchema);
