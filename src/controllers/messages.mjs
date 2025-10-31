import MessageModel from '../models/message.mjs';

const Messages = class Messages {
  constructor(app, connect) {
    this.app = app;
    this.MessageModel = MessageModel;
    this.run();
  }

  getAll() {
    this.app.get('/messages', async (req, res) => {
      try {
        const messages = await this.MessageModel.find();
        res.status(200).json(messages);
      } catch (err) {
        console.error(`[ERROR] messages -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/message/:id', async (req, res) => {
      try {
        const message = await this.MessageModel.findById(req.params.id);
        res.status(200).json(message || {});
      } catch (err) {
        console.error(`[ERROR] message/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/message', async (req, res) => {
      try {
        const message = new this.MessageModel(req.body);
        const savedMessage = await message.save();
        res.status(201).json(savedMessage);
      } catch (err) {
        console.error(`[ERROR] messages/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/message/:id', async (req, res) => {
      try {
        const updatedMessage = await this.MessageModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedMessage) return res.status(404).json({ code: 404, message: 'Message not found' });
        res.status(200).json(updatedMessage);
      } catch (err) {
        console.error(`[ERROR] messages/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/message/:id', async (req, res) => {
      try {
        const deletedMessage = await this.MessageModel.findByIdAndDelete(req.params.id);
        if (!deletedMessage) return res.status(404).json({ code: 404, message: 'Message not found' });
        res.status(200).json(deletedMessage);
      } catch (err) {
        console.error(`[ERROR] messages/:id -> ${err}`);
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

export default Messages;
