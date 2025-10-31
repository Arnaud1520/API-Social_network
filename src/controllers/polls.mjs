import Poll from '../models/poll.mjs';
import Answer from '../models/pollAnswer.mjs';
import Question from '../models/pollQuestion.mjs';
import Vote from '../models/pollVote.mjs';

const Polls = class Polls {
  constructor(app, connect) {
    this.app = app;
    this.PollModel = Poll;
    this.QuestionModel = Question;
    this.AnswerModel = Answer;
    this.VoteModel = Vote;

    this.run();
  }

  // Créer un sondage
  createPoll() {
    this.app.post('/poll', async (req, res) => {
      try {
        const poll = new this.PollModel(req.body);
        const saved = await poll.save();
        res.status(201).json(saved);
      } catch (err) {
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  // Ajouter une question à un sondage
  addQuestion() {
    this.app.post('/poll/:pollId/question', async (req, res) => {
      try {
        const question = new this.QuestionModel({ ...req.body, poll: req.params.pollId });
        const saved = await question.save();
        res.status(201).json(saved);
      } catch (err) {
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  // Ajouter une réponse à une question
  addAnswer() {
    this.app.post('/question/:questionId/answer', async (req, res) => {
      try {
        const answer = new this.AnswerModel({ ...req.body, question: req.params.questionId });
        const saved = await answer.save();
        res.status(201).json(saved);
      } catch (err) {
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  // Voter pour une réponse (1 vote par participant par question)
  vote() {
    this.app.post('/question/:questionId/vote', async (req, res) => {
      try {
        const { participant, answerId } = req.body;

        const existingVote = await this.VoteModel.findOne({ participant, question: req.params.questionId });
        if (existingVote) return res.status(400).json({ message: 'Participant already voted' });

        const vote = new this.VoteModel({
          participant,
          question: req.params.questionId,
          answer: answerId
        });

        await vote.save();
        await this.AnswerModel.findByIdAndUpdate(answerId, { $inc: { votes: 1 } });

        res.status(200).json({ message: 'Vote registered' });
      } catch (err) {
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  // Récupérer sondage avec questions et réponses
  getPollById() {
    this.app.get('/poll/:id', async (req, res) => {
      try {
        const poll = await this.PollModel.findById(req.params.id);
        if (!poll) return res.status(404).json({ message: 'Poll not found' });

        const questions = await this.QuestionModel.find({ poll: poll._id });
        const questionsWithAnswers = await Promise.all(
          questions.map(async q => {
            const answers = await this.AnswerModel.find({ question: q._id });
            return { ...q.toJSON(), answers };
          })
        );

        res.status(200).json({ ...poll.toJSON(), questions: questionsWithAnswers });
      } catch (err) {
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  run() {
    this.createPoll();
    this.addQuestion();
    this.addAnswer();
    this.vote();
    this.getPollById();
  }
};

export default Polls;
