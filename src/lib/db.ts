import mongoose from 'mongoose';

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) return;

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri || mongoUri.trim() === '' || (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://'))) {
    console.log('[EMS DB] MONGODB_URI not set or invalid.');
    return;
  }

  try {
    mongoose.connection.on('disconnected', () => {
      console.log('[EMS DB] MongoDB disconnected.');
      isConnected = false;
    });

    const db = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = db.connections[0].readyState === 1;
    console.log('[EMS DB] Successfully connected to MongoDB.');
  } catch (error) {
    console.log('[EMS DB] MongoDB connection failed.', error);
    isConnected = false;
  }
}

