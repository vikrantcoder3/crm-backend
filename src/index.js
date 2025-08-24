import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";



dotenv.config();
connectDB(); // connect to MongoDB

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware   
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies

// Test Route
app.use("/api/contacts", contactRoutes); // Use contact routes

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
