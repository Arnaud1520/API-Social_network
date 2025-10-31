import AlbumModel from '../models/album.mjs';
import PhotoModel from '../models/photo.mjs';

const Photos = class Photos {
  constructor(app, connect) {
    this.app = app;
    this.PhotoModel = PhotoModel;
    this.AlbumModel = AlbumModel;
    this.run();
  }

  getByAlbum() {
    this.app.get('/album/:albumId/photos', async (req, res) => {
      try {
        const photos = await this.PhotoModel.find({ album: req.params.albumId });
        res.status(200).json(photos);
      } catch (err) {
        console.error(`[ERROR] photos/album -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  showById() {
    this.app.get('/album/:albumId/photo/:id', async (req, res) => {
      try {
        const photo = await this.PhotoModel.findOne({ _id: req.params.id, album: req.params.albumId });
        res.status(200).json(photo || {});
      } catch (err) {
        console.error(`[ERROR] photo/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  create() {
    this.app.post('/album/:albumId/photo', async (req, res) => {
      try {
        const photo = new this.PhotoModel({ ...req.body, album: req.params.albumId });
        const savedPhoto = await photo.save();
        await this.AlbumModel.findByIdAndUpdate(req.params.albumId, { $push: { photos: savedPhoto._id } });
        res.status(201).json(savedPhoto);
      } catch (err) {
        console.error(`[ERROR] photos/create -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  update() {
    this.app.put('/album/:albumId/photo/:id', async (req, res) => {
      try {
        const updatedPhoto = await this.PhotoModel.findOneAndUpdate(
          { _id: req.params.id, album: req.params.albumId },
          req.body,
          { new: true }
        );
        if (!updatedPhoto) return res.status(404).json({ code: 404, message: 'Photo not found' });
        res.status(200).json(updatedPhoto);
      } catch (err) {
        console.error(`[ERROR] photos/update -> ${err}`);
        res.status(400).json({ code: 400, message: 'Bad Request' });
      }
    });
  }

  deleteById() {
    this.app.delete('/album/:albumId/photo/:id', async (req, res) => {
      try {
        const deletedPhoto = await this.PhotoModel.findOneAndDelete({ _id: req.params.id, album: req.params.albumId });
        if (!deletedPhoto) return res.status(404).json({ code: 404, message: 'Photo not found' });
        await this.AlbumModel.findByIdAndUpdate(req.params.albumId, { $pull: { photos: req.params.id } });
        res.status(200).json(deletedPhoto);
      } catch (err) {
        console.error(`[ERROR] photos/:id -> ${err}`);
        res.status(500).json({ code: 500, message: 'Internal Server Error' });
      }
    });
  }

  run() {
    this.getByAlbum();
    this.showById();
    this.create();
    this.update();
    this.deleteById();
  }
};

export default Photos;
