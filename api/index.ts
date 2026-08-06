import 'dotenv/config';
import express from 'express';
import routes from '../src/api/routes';
import { connectToDatabase } from '../src/lib/db';

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Connect to DB before handling requests
let dbConnected = false;
app.use(async (req, res, next) => {
  if (!dbConnected) {
    await connectToDatabase();
    dbConnected = true;
  }
  next();
});

// Express API routes
app.use('/api', routes);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('[EMS Global Error Handler]', err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});


export default app;
