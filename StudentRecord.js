const mongoose = require('mongoose');

// 🔗 Connect to MongoDB Atlas (NO old options)
mongoose.connect(
  "mongodb+srv://student_admin:Student%40123@clusterstudent.c4gvgd4.mongodb.net/student_management?retryWrites=true&w=majority"
).then(() => {
  console.log("🌍 MongoDB Connected from StudentRecord.js");
}).catch((err) => {
  console.error("❌ Connection Error:", err);
});

// ------------------------------
// SCHEMA
// ------------------------------
const studentRecordSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  standard: { type: Number, required: true },
  father_name: { type: String, required: true }
});

// EXACT COLLECTION NAME IN MONGODB: Student_Record
const StudentRecord = mongoose.model(
  "StudentRecord",
  studentRecordSchema,
  "Student_Record"
);

module.exports = StudentRecord;
