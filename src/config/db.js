const mongoose = require('mongoose');

let mongod = null;

const connectDB = async () => {
  try {
    const dbUri = process.env.MONGODB_URI;
    console.log(`Connecting to database: ${dbUri}`);
    
    const conn = await mongoose.connect(dbUri, {
      serverSelectionTimeoutMS: 4000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`\n[WARNING] MongoDB Connection failed: ${error.message}`);
    console.log('Initiating automatic in-memory MongoDB server fallback...');
    
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      
      console.log(`In-memory MongoDB Server started successfully! Connection string: ${uri}`);
      
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB Connected (In-Memory Fallback): ${conn.connection.host}`);
      
      global.__MONGOD__ = mongod;
    } catch (fallbackError) {
      console.error(`[ERROR] In-memory database initialization failed: ${fallbackError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
