const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// MongoDB Connect (Safe)
// =====================
let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
  console.log("MongoDB Connected ✅");
}

// auto-connect before every request
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// =====================
// MODELS
// =====================
const EducationSchema = new mongoose.Schema({
  degree: String,
  college: String,
  year: String,
  cgpa: String,
});
const Education = mongoose.models.Education || mongoose.model("Education", EducationSchema);

const ProjectSchema = new mongoose.Schema({
  title: String,
  mentor: String,
  date: String,
  tech: [String],
  description: String,
});
const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);

const SkillSchema = new mongoose.Schema({
  category: String,
  items: [String],
});
const Skill = mongoose.models.Skill || mongoose.model("Skill", SkillSchema);

// =====================
// API ROUTES
// =====================
app.get("/education", async (req, res) => {
  try {
    const data = await Education.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/projects", async (req, res) => {
  try {
    const data = await Project.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/skills", async (req, res) => {
  try {
    const data = await Skill.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// SERVE FRONTEND
// =====================
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =====================
// START SERVER
// =====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
