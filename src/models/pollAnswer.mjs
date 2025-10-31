import mongoose from 'mongoose';

const PollAnswerSchema = new mongoose.Schema({
  text: { type: String, required: true },
  question: { type: mongoose.Types.ObjectId, ref: 'PollQuestion', required: true },
  votes: { type: Number, default: 0 }
}, {
  collection: 'poll_answers',
  versionKey: false
});

export default mongoose.model('pollAnswer', PollAnswerSchema);
