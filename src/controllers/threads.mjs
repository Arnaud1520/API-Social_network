import ThreadModel from '../models/thread.mjs';

const Threads = class Threads {
  constructor(app, connect) {
    this.app = app;
    this.ThreadModel = ThreadModel;
    this.run();
  }

  getAll() {
    this.app.get('/threads', async (req, res) => {
      try {
        const threads = await this.ThreadModel.find();
        res.status(200).json(threads);
      } catch (err) {
        console.error(`[ERROR] threads -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/thread/:id', async (req, res) => {
      try {
        const thread = await this.ThreadModel.findById(req.params.id);
        res.status(200).json(thread || {});
      } catch (err) {
        console.error(`[ERROR] thread/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/thread', async (req, res) => {
      try {
        const thread = new this.ThreadModel(req.body);
        const savedThread = await thread.save();
        res.status(201).json(savedThread);
      } catch (err) {
        console.error(`[ERROR] threads/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/thread/:id', async (req, res) => {
      try {
        const updatedThread = await this.ThreadModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedThread) return res.status(404).json({ code: 404, message: 'Thread not found' });
        res.status(200).json(updatedThread);
      } catch (err) {
        console.error(`[ERROR] threads/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/thread/:id', async (req, res) => {
      try {
        const deletedThread = await this.ThreadModel.findByIdAndDelete(req.params.id);
        if (!deletedThread) return res.status(404).json({ code: 404, message: 'Thread not found' });
        res.status(200).json(deletedThread);
      } catch (err) {
        console.error(`[ERROR] threads/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  run() {
    this.getAll();
    this.create();
    this.showById();
    this.update();
    this.deleteById();
  }
};

export default Threads;
