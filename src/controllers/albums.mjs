import AlbumModel from '../models/album.mjs';

const Albums = class Albums {
  constructor(app, connect) {
    this.app = app;
    this.AlbumModel = AlbumModel;
    this.run();
  }

  getAll() {
    this.app.get('/albums', async (req, res) => {
      try {
        const albums = await this.AlbumModel.find().populate('photos');
        res.status(200).json(albums);
      } catch (err) {
        console.error(`[ERROR] albums -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/album/:id', async (req, res) => {
      try {
        const album = await this.AlbumModel.findById(req.params.id).populate('photos');
        res.status(200).json(album || {});
      } catch (err) {
        console.error(`[ERROR] album/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/album', async (req, res) => {
      try {
        const album = new this.AlbumModel(req.body);
        const savedAlbum = await album.save();
        res.status(201).json(savedAlbum);
      } catch (err) {
        console.error(`[ERROR] albums/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/album/:id', async (req, res) => {
      try {
        const updatedAlbum = await this.AlbumModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedAlbum) return res.status(404).json({ code: 404, message: 'Album not found' });
        res.status(200).json(updatedAlbum);
      } catch (err) {
        console.error(`[ERROR] albums/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/album/:id', async (req, res) => {
      try {
        const deletedAlbum = await this.AlbumModel.findByIdAndDelete(req.params.id);
        if (!deletedAlbum) return res.status(404).json({ code: 404, message: 'Album not found' });
        res.status(200).json(deletedAlbum);
      } catch (err) {
        console.error(`[ERROR] albums/:id -> ${err}`);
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

export default Albums;
