import { Pool } from "pg";

// If you're using dotenv, import and run it at the entry point of your app (e.g., next.config.js or index.ts)
// Uncomment the next line if you want dotenv here as well
// import dotenv from 'dotenv';
// dotenv.config();

const connectionPool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  user: process.env.POSTGRES_USER,
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DATABASE,
  password: process.env.POSTGRES_PASSWORD,
  port: 5432,
});
