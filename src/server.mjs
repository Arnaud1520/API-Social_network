// Dependencies
import bodyParser from 'body-parser';
import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';

// Core
import config from './config.mjs';
import routes from './controllers/routes.mjs';

const Server = class Server {
  constructor() {
    this.app = express();
    this.config = config[process.argv[2]] || config.development;
  }

  async dbConnect() {
  try {
    await mongoose.connect(this.config.mongodb, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log("MongoDB connecté !");
  } catch (err) {
    console.error(`[ERROR] api dbConnect() -> ${err}`);
  }
}


  middleware() {
    this.app.use(compression());
    this.app.use(cors());
    this.app.use(bodyParser.urlencoded({ extended: true }));
    this.app.use(bodyParser.json());
  }

  routes() {
    // Tous les controllers
    new routes.Users(this.app, this.connect);
    new routes.Events(this.app, this.connect);
    new routes.Groups(this.app, this.connect);
    new routes.Albums(this.app, this.connect);
    new routes.Photos(this.app, this.connect);
    new routes.Polls(this.app, this.connect); // gère questions, answers et votes
    new routes.TicketTypes(this.app, this.connect);
    new routes.TicketPurchases(this.app, this.connect);
    new routes.ShoppingItems(this.app, this.connect);

    // Endpoint test rapide
    this.app.get('/test', (req, res) => {
      res.json({ message: 'API OK' });
    });

    // Route 404
    this.app.use((req, res) => {
      res.status(404).json({
        code: 404,
        message: 'Not Found'
      });
    });
  }

  security() {
    this.app.use(helmet());
    this.app.disable('x-powered-by');
  }

  async run() {
    try {
      await this.dbConnect();
      this.security();
      this.middleware();
      this.routes();
      this.app.listen(this.config.port, () => {
        console.log(`✅ Serveur lancé sur le port ${this.config.port}`);
      });
    } catch (err) {
      console.error(`[ERROR] Server -> ${err}`);
    }
  }
};

export default Server;
