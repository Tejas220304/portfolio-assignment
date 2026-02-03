const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// DB CONNECT (serverless safe)
// =====================
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGO_URI)
      .then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// =====================
// MODELS
// =====================

// Education Model
const EducationSchema = new mongoose.Schema({
  degree: String,
  college: String,
  year: String,
  cgpa: String,
});
const Education = mongoose.models.Education || mongoose.model("Education", EducationSchema);

// Project Model
const ProjectSchema = new mongoose.Schema({
  title: String,
  mentor: String,
  date: String,
  tech: [String],
  description: String,
});
const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);

// Skills Model
const SkillSchema = new mongoose.Schema({
  category: String,
  items: [String],
});
const Skill = mongoose.models.Skill || mongoose.model("Skill", SkillSchema);

// =====================
// ROUTES
// =====================

app.get("/", async (req, res) => {
  res.send("Portfolio API Running ✅");
});

app.get("/education", async (req, res) => {
  try {
    await connectDB();
    const data = await Education.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/projects", async (req, res) => {
  try {
    await connectDB();
    const data = await Project.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/skills", async (req, res) => {
  try {
    await connectDB();
    const data = await Skill.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Export for Vercel
module.exports = app;
