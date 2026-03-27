import mongoose from "mongoose";
import dns from "node:dns/promises";
import Ingredient from "../models/ingredient.model.js";
/**
 * Establishes a connection to the MongoDB database using the MONGODB_URI environment variable.
 * Logs the connection host upon success.
 * 
 * @returns {Promise<void>} Resolves when the database connection is successfully established.
 */

async function connectDB() {
  dns.setServers(["8.8.8.8"]);
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI environment variable is not defined");
    }
    // Create a connection instance to connect to the database
    
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected !! DB HOST: ${conn.connection.host}`);

    // Keep Ingredient indexes aligned with schema (drops old unique index if present)
    await Ingredient.syncIndexes();
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
}

export default connectDB;
