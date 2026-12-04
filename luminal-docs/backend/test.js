const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

async function run() {
  console.log("Starting in-memory MongoDB...");
  
  // This spins up a fake MongoDB server on your PC
  const mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();

  console.log("Connecting to:", uri);

  try {
    await mongoose.connect(uri);
    console.log("✅ SUCCESS! Connected to In-Memory MongoDB.");
    
    // Stop the server when done
    await mongoose.disconnect();
    await mongoServer.stop();
    process.exit(0);
  } catch (err) {
    console.error("❌ FAILED", err);
    process.exit(1);
  }
}

run();