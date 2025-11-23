const express = require("express");
const cors = require("cors");
const StudentRecord = require("./StudentRecord"); // DB auto-connects here

const app = express();

app.use(cors());
app.use(express.json());

// ---------------------------------------------------------
// ROUTES
// ---------------------------------------------------------

// Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await StudentRecord.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get one student by id
app.get("/api/students/:id", async (req, res) => {
  try {
    const studentId = Number(req.params.id);
    const student = await StudentRecord.findOne({ id: studentId });

    if (!student) return res.status(404).json({ message: "Student not found" });

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create student
app.post("/api/students", async (req, res) => {
  try {
    const newStudent = new StudentRecord(req.body);
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update student
app.put("/api/students/:id", async (req, res) => {
  try {
    const studentId = Number(req.params.id);

    const updated = await StudentRecord.findOneAndUpdate(
      { id: studentId },
      req.body,
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Student not found" });

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete student
app.delete("/api/students/:id", async (req, res) => {
  try {
    const studentId = Number(req.params.id);

    const deleted = await StudentRecord.findOneAndDelete({ id: studentId });

    if (!deleted) return res.status(404).json({ message: "Student not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---------------------------------------------------------
// START SERVER
// ---------------------------------------------------------
app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
