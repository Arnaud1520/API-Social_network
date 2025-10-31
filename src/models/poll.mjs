import mongoose from 'mongoose';

const PollSchema = new mongoose.Schema({
  title: { type: String, required: true },
  event: { type: mongoose.Types.ObjectId, ref: 'Event', required: true }
}, {
  collection: 'polls',
  versionKey: false
});

export default mongoose.model('poll', PollSchema);
