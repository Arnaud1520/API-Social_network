import mongoose from "mongoose";

const TicketPurchaseSchema = new mongoose.Schema({
  ticketType: { type: mongoose.Schema.Types.ObjectId, ref: "TicketType" },
  firstname: String,
  lastname: String,
  address: String,
  purchaseDate: Date
}, { collection: "ticket_purchases", versionKey: false });

export default mongoose.model("ticketPurchase", TicketPurchaseSchema);
