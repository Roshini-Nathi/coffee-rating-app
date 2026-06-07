const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Coffee = require("./models/Coffee");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/coffeeDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* -----------------------------
   GET all coffees
------------------------------*/
app.get("/coffees", async (req, res) => {
  const coffees = await Coffee.find();
  res.json(coffees);
});

/* -----------------------------
   ADD sample data (FIX ROUTE)
   Run once in browser:
   http://localhost:5000/add-sample
------------------------------*/
app.get("/add-sample", async (req, res) => {
  try {
    await Coffee.insertMany([
      { name: "Espresso", votes: 0 },
      { name: "Cappuccino", votes: 0 },
      { name: "Latte", votes: 0 },
      { name: "Americano", votes: 0 }
    ]);

    res.send("Sample data added successfully ☕");
  } catch (err) {
    res.send("Error adding data: " + err.message);
  }
});

/* -----------------------------
   Add new coffee (optional)
------------------------------*/
app.post("/coffees", async (req, res) => {
  const coffee = new Coffee({
    name: req.body.name,
    votes: 0
  });

  await coffee.save();
  res.json(coffee);
});

/* -----------------------------
   Vote API
------------------------------*/
app.post("/vote/:id", async (req, res) => {
  try {
    const coffee = await Coffee.findById(req.params.id);

    if (!coffee) {
      return res.status(404).send("Coffee not found");
    }

    coffee.votes += 1;
    await coffee.save();

    res.json(coffee);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* -----------------------------
   Start server
------------------------------*/
app.listen(5000, () => {
  console.log("Server running on port 5000");
});