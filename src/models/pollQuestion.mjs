import mongoose from 'mongoose';

const PollQuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  poll: { type: mongoose.Types.ObjectId, ref: 'Poll', required: true }
}, {
  collection: 'poll_questions',
  versionKey: false
});

export default mongoose.model('pollQuestion', PollQuestionSchema);
