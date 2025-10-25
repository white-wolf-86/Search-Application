import express from "express";
import cors from "cors";
import saveQueries from "./src/controllers/searchController";
import { fetchQueries } from "./src/controllers/fetchController";

console.log("runnning backend app......")

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

app.post("/search/save", saveQueries);
app.get("/search/details", fetchQueries);



app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
}).on('error', (err) => {
  console.error('Failed to start server:', err);
});

