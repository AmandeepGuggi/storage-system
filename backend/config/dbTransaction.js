import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27018"; // use your actual port if different
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("myDatabase");
    const usersCollection = db.collection("users");
    const postsCollection = db.collection("posts");

    const session = client.startSession();

    // Start transaction properly
    session.startTransaction();

    try {
      await usersCollection.insertOne(
        { name: "vishu", age: '30' },
        { session } // attach session
      );

      await postsCollection.insertOne(
        { postOwner: "vishu", title: "Hello World", content: "This is my first post." },
        { session } // attach session
      );

      await session.commitTransaction();
      console.log("✅ Transaction committed successfully.");
    } catch (err) {
      console.error("❌ Transaction failed, rolling back:", err);
      await session.abortTransaction();
    } finally {
      await session.endSession();
    }
  } catch (err) {
    console.error("❌ Database error:", err);
  } finally {
    await client.close();
    console.log("✅ Database disconnected.");
  }
}

run();
