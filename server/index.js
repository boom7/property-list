import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import propertyRoutes from "./routes/propertyRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/properties", propertyRoutes);
app.use("/api/favorites", favoriteRoutes);

// connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/realestate", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ Mongo connection error:", err));

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Node.js backend!" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
