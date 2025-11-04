const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const vendorRoutes = require("./routes/vendors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB (Compass / Local)
mongoose.connect("mongodb://127.0.0.1:27017/marketplace")
  .then(() => console.log("✅ Connected to MongoDB (Marketplace Database)"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Welcome to the Multi-Vendor Marketplace API 🚀");
});

app.use("/api", vendorRoutes);

const PORT = 7000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
