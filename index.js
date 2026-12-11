
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const client = new MongoClient(process.env.MONGODB_URI);
let expenses;

const startServer = async () => {
  try {
    await client.connect();

    const db = client.db("daily-bazar-hisab");
    expenses = db.collection("expenses");

    console.log("MongoDB Connected!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error.message);
  }
};

// POST - Add Expense
app.post("/api/expenses", async (req, res) => {
  try {
    const data = req.body;

    data.quantity = Number(data.quantity);
    data.price = Number(data.price);
    data.totalPrice = data.quantity * data.price;
    data.date = new Date(data.date);
    data.createdAt = new Date();

    const result = await expenses.insertOne(data);

    res.status(201).json({
      success: true,
      insertedId: result.insertedId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - All Expenses
app.get("/api/expenses", async (req, res) => {
  try {
    const result = await expenses.find().sort({ date: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Single Expense
app.get("/api/expenses/:id", async (req, res) => {
  try {
    const result = await expenses.findOne({
      _id: new ObjectId(req.params.id),
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Update Expense
app.put("/api/expenses/:id", async (req, res) => {
  try {
    const data = req.body;

    data.quantity = Number(data.quantity);
    data.price = Number(data.price);
    data.totalPrice = data.quantity * data.price;
    data.date = new Date(data.date);
    data.updatedAt = new Date();

    const result = await expenses.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: data }
    );

    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Expense
app.delete("/api/expenses/:id", async (req, res) => {
  try {
    const result = await expenses.deleteOne({
      _id: new ObjectId(req.params.id),
    });

    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

startServer();
