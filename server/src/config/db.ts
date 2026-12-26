
import { MongoClient, Db } from 'mongodb';
import { env } from './env';

let client: MongoClient | null = null;
let db: Db | null = null;
let connectionPromise: Promise<void> | null = null;

export async function connectDB(): Promise<void> {
  if (db) return;
  if (connectionPromise) return connectionPromise;

  connectionPromise = (async () => {
    let newClient: MongoClient | null = null;

    try {
      newClient = new MongoClient(env.MONGODB_URI);
      client = newClient;

      await newClient.connect();
      db = newClient.db();
    } catch (error) {
      if (newClient) {
        await newClient.close().catch(() => undefined);
      }

      client = null;
      db = null;
      connectionPromise = null;

      throw error;
    }
  })();

  return connectionPromise;
}

export function getDB(): Db {
  if (!db) {
    throw new Error('Database not connected. Call connectDB() first.');
  }

  return db;
}

export function getClient(): MongoClient | null {
  return client;
}
