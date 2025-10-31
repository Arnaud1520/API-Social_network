import mongoose from "mongoose";

const ThreadSchema = new mongoose.Schema({
  group: { type: mongoose.Schema.Types.ObjectId, ref: "Group", default: null },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", default: null },
}, { collection: "threads", versionKey: false });

export default mongoose.model("thread", ThreadSchema);
