import { MongoClient } from 'mongodb';
import { MongoMemoryServer } from 'mongodb-memory-server';

let client = null;
let db = null;
let mongoServer = null;

export const connectDB = async () => {
  try {
    const useMemoryDB = process.env.USE_MEMORY_DB === 'true';

    if (useMemoryDB) {
      console.log('Starting MongoDB Memory Server...');
      mongoServer = await MongoMemoryServer.create();
      const uri = mongoServer.getUri();
      console.log('MongoDB Memory Server started at:', uri);

      client = new MongoClient(uri);
      await client.connect();
      db = client.db('gridcrud');
      console.log('Connected to MongoDB Memory Server');
    } else {
      const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/gridcrud';
      console.log('Connecting to MongoDB at:', uri);

      client = new MongoClient(uri);
      await client.connect();
      db = client.db();
      console.log('Connected to MongoDB');
    }

    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

export const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return db;
};

export const closeDB = async () => {
  try {
    if (client) {
      await client.close();
      console.log('MongoDB connection closed');
    }
    if (mongoServer) {
      await mongoServer.stop();
      console.log('MongoDB Memory Server stopped');
    }
  } catch (error) {
    console.error('Error closing database:', error);
  }
};
