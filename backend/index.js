import express from "express";
import dotenv from "dotenv";
import { connectDB, sequelize } from "./config/db.js";
import { Department } from "./models/department.model.js";

dotenv.config();
const app = express();
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("✅ API is running and connected to MySQL!");
});

const startServer = async () => {
  await connectDB();
  await sequelize.sync({ alter: true });
  console.log("🧩 All models synchronized successfully!");

  // 🧠 Insert test data
  await Department.create({
    department_name: "Cardiology",
    description: "Handles all heart-related treatments and checkups."
  });

  console.log("✅ Test department inserted!");

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
};


startServer();
