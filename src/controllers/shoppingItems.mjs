import ShoppingItem from '../models/shoppingItem.mjs';

const Shopping = class Shopping {
  constructor(app, connect) {
    this.app = app;
    this.ShoppingModel = ShoppingItem;
    this.run();
  }

  getAll() {
    this.app.get('/shopping', async (req, res) => {
      try {
        const items = await this.ShoppingModel.find();
        res.status(200).json(items);
      } catch (err) {
        console.error(`[ERROR] shopping -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/shopping', async (req, res) => {
      try {
        const item = new this.ShoppingModel(req.body);
        const savedItem = await item.save();
        res.status(201).json(savedItem);
      } catch (err) {
        console.error(`[ERROR] shopping/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/shopping/:id', async (req, res) => {
      try {
        const deletedItem = await this.ShoppingModel.findByIdAndDelete(req.params.id);
        if (!deletedItem) return res.status(404).json({ code: 404, message: 'Item not found' });
        res.status(200).json(deletedItem);
      } catch (err) {
        console.error(`[ERROR] shopping/:id -> ${err}`);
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

export default Shopping;
