const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mindcare';
    
    // Set connection timeout options
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000
    });
    console.log(`[MongoDB] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    console.warn(`[MongoDB] Local MongoDB connection failed (${err.message}). Starting embedded in-memory database...`);
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create();
      const memUri = memoryServer.getUri();
      const conn = await mongoose.connect(memUri);
      console.log(`[MongoDB] Connected to In-Memory MongoDB Server at: ${memUri}`);
      
      // Auto-seed if memory server is created
      const seeder = require('../data/seeder');
      await seeder.seedAll();
      
      return conn;
    } catch (innerErr) {
      console.error(`[MongoDB] Fatal error initializing database:`, innerErr);
      throw innerErr;
    }
  }
};

const closeDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
};

module.exports = { connectDB, closeDB };
