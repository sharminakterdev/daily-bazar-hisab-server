
import { MongoClient } from "mongodb";

let client;
let db;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing in .env file");
    }

    client = new MongoClient(uri);

    await client.connect();

    db = client.db("daily-bazar-db");

    console.log("MongoDB Connected Successfully!");

    return db;
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

const getDB = () => {
  if (!db) {
    throw new Error("Database is not connected");
  }

  return db;
};

export { connectDB, getDB };
