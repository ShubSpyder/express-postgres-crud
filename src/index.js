import "dotenv/config";

import express from "express";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";

const app = express();

import pool from "./config/db.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { createUserTable } from "./data/createUserTable.js";

const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

//Routes
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT current_database()");
    res.json({
      message: "DB connected",
      dbName: result.rows[0].current_database,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/test-throw", (req, res) => {
  throw new Error("Synchronous throw test");
});

app.use("/api", userRoutes);

//Error handling middleware
app.use(errorHandler);

//create table if not exists
createUserTable();

//test pg connection
pool.connect((err, client, release) => {
  if (err) {
    console.error("Error acquiring client", err.stack);
  } else {
    console.log("Connected to the database");
    release();
  }
});

//server running
app.listen(port, () => {
  console.log(`db user: ${process.env.DB_USER}`);
  console.log(`Server is running on port ${port}`);
});
