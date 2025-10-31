import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  email: { type: String, unique: true }, 
  avatar: String,
}, { collection: "users", versionKey: false });

export default mongoose.model("user", UserSchema);
