import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import routes from "./routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/jobs", routes);

// Express 5 sends errors from async routes here
app.use((err, req, res, next) => {
  const badInput = ["ValidationError", "CastError"].includes(err.name) || err.status === 400;
  if (!badInput) console.error(err);
  res.status(badInput ? 400 : 500).json({ message: badInput ? err.message : "Server error" });
});

try {
  await mongoose.connect(process.env.MONGO_URI);
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API running on port ${port}`));
} catch (err) {
  console.error("MongoDB connection failed:", err.message);
  process.exit(1);
}
