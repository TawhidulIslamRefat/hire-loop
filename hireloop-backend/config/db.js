import mongoose from "mongoose";

let connectionPromise = null;

/**
 * Connect to MongoDB. Safe to call repeatedly; the connection is cached for
 * the lifetime of the process.
 */
export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured. Add it to .env (see .env.example).");
  }

  const options = {
    serverSelectionTimeoutMS: 10_000,
  };

  if (process.env.MONGODB_DB) {
    options.dbName = process.env.MONGODB_DB;
  }

  mongoose.set("strictQuery", true);

  connectionPromise = mongoose
    .connect(uri, options)
    .then(() => {
      console.log(`[db] connected to ${mongoose.connection.name}`);
      return mongoose.connection;
    })
    .catch((error) => {
      connectionPromise = null;
      throw error;
    });

  return connectionPromise;
}

export async function disconnectDB() {
  connectionPromise = null;

  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

export default connectDB;
