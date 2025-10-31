import mongoose from "mongoose";

const TicketTypeSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  name: String,
  price: Number,
  quantity: Number
}, { collection: "ticket_types", versionKey: false });

export default mongoose.model("ticketType", TicketTypeSchema);
