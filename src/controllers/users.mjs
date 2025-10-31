import UserModel from '../models/user.mjs';

const Users = class Users {
  constructor(app, connect) {
    this.app = app;
    this.UserModel = UserModel;

    this.run();
  }

  getAll() {
    this.app.get('/users', async (req, res) => {
      try {
        const users = await this.UserModel.find();
        res.status(200).json(users);
      } catch (err) {
        console.error(`[ERROR] users -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/user/:id', async (req, res) => {
      try {
        const user = await this.UserModel.findById(req.params.id);
        res.status(200).json(user || {});
      } catch (err) {
        console.error(`[ERROR] users/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/user', async (req, res) => {
      try {
        const user = new this.UserModel(req.body);
        const savedUser = await user.save();
        res.status(201).json(savedUser);
      } catch (err) {
        console.error(`[ERROR] users/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/user/:id', async (req, res) => {
      try {
        const updatedUser = await this.UserModel.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );
        if (!updatedUser) return res.status(404).json({ code: 404, message: 'User not found' });
        res.status(200).json(updatedUser);
      } catch (err) {
        console.error(`[ERROR] users/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/user/:id', async (req, res) => {
      try {
        const deletedUser = await this.UserModel.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).json({ code: 404, message: 'User not found' });
        res.status(200).json(deletedUser);
      } catch (err) {
        console.error(`[ERROR] users/:id -> ${err}`);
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

export default Users;
