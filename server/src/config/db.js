import mongoose from 'mongoose';

const dbState = {
  connected: false,
  mode: 'local-json',
  uri: null,
};

/**
 * Connect to MongoDB when available; otherwise fall back cleanly to local JSON storage
 * so the clinic booking API remains functional during offline/local demos.
 */
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/addlife_physio';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 2000,
    });
    dbState.connected = true;
    dbState.mode = 'mongodb';
    dbState.uri = uri;
    console.log(`[DB] Connected to MongoDB (${uri})`);
  } catch (err) {
    dbState.connected = false;
    dbState.mode = 'local-json';
    await mongoose.disconnect().catch(() => {});
    console.warn(`[DB] MongoDB unavailable (${err.message}). Using local JSON store in server/data/appointments.json.`);
  }
}

export function getDbState() {
  return { ...dbState };
}
