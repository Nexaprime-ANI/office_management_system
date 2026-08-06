import type { NextApiRequest, NextApiResponse } from 'next';
import express from 'express';
import routes from '../../src/api/routes';
import { connectToDatabase } from '../../src/lib/db';

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('[EMS Global Error Handler]', err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

let dbConnected = false;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!dbConnected) {
    await connectToDatabase();
    dbConnected = true;
  }
  
  return new Promise((resolve) => {
    app(req as any, res as any);
    res.on('finish', resolve);
  });
}

export const config = {
  api: {
    bodyParser: false, // Let Express handle body parsing
    externalResolver: true,
  },
};
