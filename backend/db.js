import { MongoClient } from "mongodb";
export const client = new MongoClient("mongodb://127.0.0.1:27017/storageApp");

export async function connectDB() {
try {
  await client.connect();
  console.log("✅ Connected to MongoDB");
  return client.db();
} catch (error) {
  console.error("❌ Connection failed:", error);
}
}

process.on("SIGINT", async () => {
  await client.close();
  console.log("✅ Disconnected from MongoDB");
  process.exit(0);
});