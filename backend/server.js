const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const bodyparser = require("body-parser");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyparser.json());
app.use(cors());

// Use Atlas URI from .env
const client = new MongoClient(process.env.MONGO_URI);
const dbName = "SumitOp";

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    const db = client.db(dbName);
    const collection = db.collection("passwords");

    // Get all passwords
    app.get("/", async (req, res) => {
      const result = await collection.find({}).toArray();
      res.json(result);
    });

    // Save a password
    app.post("/", async (req, res) => {
      const password = req.body;
      const result = await collection.insertOne(password);
      res.json({ success: true, result });
    });

    // Update a password
    app.put("/:id", async (req, res) => {
      const { id } = req.params;
      const update = req.body;
      const result = await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: update }
      );
      res.json({ success: true, result });
    });

    // Delete a password
    app.delete("/:id", async (req, res) => {
      const { id } = req.params;
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      res.json({ success: true, result });
    });

    app.listen(port, () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}

run();
