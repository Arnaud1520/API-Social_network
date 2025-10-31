import GroupModel from '../models/group.mjs';

const Groups = class Groups {
  constructor(app, connect) {
    this.app = app;
    this.GroupModel = GroupModel;
    this.run();
  }

  getAll() {
    this.app.get('/groups', async (req, res) => {
      try {
        const groups = await this.GroupModel.find();
        res.status(200).json(groups);
      } catch (err) {
        console.error(`[ERROR] groups -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/group/:id', async (req, res) => {
      try {
        const group = await this.GroupModel.findById(req.params.id);
        res.status(200).json(group || {});
      } catch (err) {
        console.error(`[ERROR] group/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/group', async (req, res) => {
      try {
        const group = new this.GroupModel(req.body);
        const savedGroup = await group.save();
        res.status(201).json(savedGroup);
      } catch (err) {
        console.error(`[ERROR] groups/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/group/:id', async (req, res) => {
      try {
        const updatedGroup = await this.GroupModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedGroup) return res.status(404).json({ code: 404, message: 'Group not found' });
        res.status(200).json(updatedGroup);
      } catch (err) {
        console.error(`[ERROR] groups/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/group/:id', async (req, res) => {
      try {
        const deletedGroup = await this.GroupModel.findByIdAndDelete(req.params.id);
        if (!deletedGroup) return res.status(404).json({ code: 404, message: 'Group not found' });
        res.status(200).json(deletedGroup);
      } catch (err) {
        console.error(`[ERROR] groups/:id -> ${err}`);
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

export default Groups;
