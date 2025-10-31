import CarpoolModel from '../models/carPool.mjs';

const Carpools = class Carpools {
  constructor(app, connect) {
    this.app = app;
    this.CarpoolModel = CarpoolModel;
    this.run();
  }

  getAll() {
    this.app.get('/carpools', async (req, res) => {
      try {
        const carpools = await this.CarpoolModel.find();
        res.status(200).json(carpools);
      } catch (err) {
        console.error(`[ERROR] carpools -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/carpool', async (req, res) => {
      try {
        const carpool = new this.CarpoolModel(req.body);
        const savedCarpool = await carpool.save();
        res.status(201).json(savedCarpool);
      } catch (err) {
        console.error(`[ERROR] carpool/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/carpool/:id', async (req, res) => {
      try {
        const deletedCarpool = await this.CarpoolModel.findByIdAndDelete(req.params.id);
        if (!deletedCarpool) return res.status(404).json({ code: 404, message: 'Carpool not found' });
        res.status(200).json(deletedCarpool);
      } catch (err) {
        console.error(`[ERROR] carpool/:id -> ${err}`);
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

export default Carpools;
