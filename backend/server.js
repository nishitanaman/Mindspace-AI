const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/mindspace");

const Note = mongoose.model("Note", {
  text: String
});

// ➕ Add note
app.post("/notes", async (req, res) => {
  const note = new Note({ text: req.body.text });
  await note.save();
  res.send(note);
});

// 📥 Get notes
app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.send(notes);
});

// ❌ Delete note
app.delete("/notes/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.send({ success: true });
});

// 🔍 Search (basic for now)
app.get("/search", async (req, res) => {
  const q = req.query.q;
  const notes = await Note.find({
    text: { $regex: q, $options: "i" }
  });
  res.send(notes);
});

app.listen(5000, () => console.log("Server running 🚀"));