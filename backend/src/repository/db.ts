import { config } from "dotenv";
import pkg from "pg";
const { Pool } = pkg;

config();

export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

pool.on("error", (err) => {
  console.error("Database connection error:", err);
});

// Test connection
pool.connect((err, client, release) => {
  if (err) {
    console.error("Error connecting to database:", err.message);
  } else {
    console.log("Database connected successfully");
    release();
  }
});
