import pool from "../config/db.js";

export const createUserTable = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                created_at TIMESTAMP DEFAULT NOW()
            )
        `);
    console.log("Users table created successfully");
  } catch (err) {
    console.error("Error creating users table:", err);
  }
};
