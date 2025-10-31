import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
  thread: { type: mongoose.Schema.Types.ObjectId, ref: "Thread" },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  content: String,
  parentMessage: { type: mongoose.Schema.Types.ObjectId, ref: "Message", default: null }
}, { collection: "messages", versionKey: false });

export default mongoose.model("message", MessageSchema);
