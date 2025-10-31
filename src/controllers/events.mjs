import EventModel from '../models/event.mjs';

const Events = class Events {
  constructor(app, connect) {
    this.app = app;
    this.EventModel = EventModel;
    this.run();
  }

  getAll() {
    this.app.get('/events', async (req, res) => {
      try {
        const events = await this.EventModel.find();
        res.status(200).json(events);
      } catch (err) {
        console.error(`[ERROR] events -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/event/:id', async (req, res) => {
      try {
        const event = await this.EventModel.findById(req.params.id);
        res.status(200).json(event || {});
      } catch (err) {
        console.error(`[ERROR] event/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/event', async (req, res) => {
      try {
        const event = new this.EventModel(req.body);
        const savedEvent = await event.save();
        res.status(201).json(savedEvent);
      } catch (err) {
        console.error(`[ERROR] events/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/event/:id', async (req, res) => {
      try {
        const updatedEvent = await this.EventModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedEvent) return res.status(404).json({ code: 404, message: 'Event not found' });
        res.status(200).json(updatedEvent);
      } catch (err) {
        console.error(`[ERROR] events/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/event/:id', async (req, res) => {
      try {
        const deletedEvent = await this.EventModel.findByIdAndDelete(req.params.id);
        if (!deletedEvent) return res.status(404).json({ code: 404, message: 'Event not found' });
        res.status(200).json(deletedEvent);
      } catch (err) {
        console.error(`[ERROR] events/:id -> ${err}`);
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

export default Events;
