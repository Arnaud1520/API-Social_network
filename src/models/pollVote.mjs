import mongoose from 'mongoose';

const PollVoteSchema = new mongoose.Schema({
  participant: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  question: { type: mongoose.Types.ObjectId, ref: 'PollQuestion', required: true },
  answer: { type: mongoose.Types.ObjectId, ref: 'PollAnswer', required: true }
}, {
  collection: 'poll_votes',
  versionKey: false
});

export default mongoose.model('pollVote', PollVoteSchema);
