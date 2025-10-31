import TicketType from '../models/ticketType.mjs';

const TicketTypes = class TicketTypes {
  constructor(app, connect) {
    this.app = app;
    this.TicketModel = TicketType;
    this.run();
  }

  getAll() {
    this.app.get('/ticket-types', async (req, res) => {
      try {
        const types = await this.TicketModel.find();
        res.status(200).json(types);
      } catch (err) {
        console.error(`[ERROR] ticket-types -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/ticket-type', async (req, res) => {
      try {
        const type = new this.TicketModel(req.body);
        const savedType = await type.save();
        res.status(201).json(savedType);
      } catch (err) {
        console.error(`[ERROR] ticket-type/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/ticket-type/:id', async (req, res) => {
      try {
        const deletedType = await this.TicketModel.findByIdAndDelete(req.params.id);
        if (!deletedType) return res.status(404).json({ code: 404, message: 'Ticket type not found' });
        res.status(200).json(deletedType);
      } catch (err) {
        console.error(`[ERROR] ticket-type/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  run() {
    this.getAll();
    this.create();
    this.deleteById();
  }
};

export default TicketTypes;
