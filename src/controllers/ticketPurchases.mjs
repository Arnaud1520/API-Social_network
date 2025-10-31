import TicketPurchase from '../models/ticketPurchase.mjs';

const TicketPurchases = class TicketPurchases {
  constructor(app, connect) {
    this.app = app;
    this.TicketModel = TicketPurchase;
    this.run();
  }

  getAll() {
    this.app.get('/ticket-purchases', async (req, res) => {
      try {
        const purchases = await this.TicketModel.find();
        res.status(200).json(purchases);
      } catch (err) {
        console.error(`[ERROR] ticket-purchases -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/ticket-purchase', async (req, res) => {
      try {
        const purchase = new this.TicketModel(req.body);
        const savedPurchase = await purchase.save();
        res.status(201).json(savedPurchase);
      } catch (err) {
        console.error(`[ERROR] ticket-purchase/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/ticket-purchase/:id', async (req, res) => {
      try {
        const deletedPurchase = await this.TicketModel.findByIdAndDelete(req.params.id);
        if (!deletedPurchase) return res.status(404).json({ code: 404, message: 'Ticket purchase not found' });
        res.status(200).json(deletedPurchase);
      } catch (err) {
        console.error(`[ERROR] ticket-purchase/:id -> ${err}`);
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

export default TicketPurchases;
