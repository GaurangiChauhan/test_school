import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    standard: "",
    father_name: "",
  });
  const [editing, setEditing] = useState(false);

  const apiUrl = "http://localhost:5000/api/students";

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      const res = await fetch(apiUrl);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input values
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "id" || name === "standard"
          ? Number(value)               // convert to number
          : value,
    });
  };

  // Submit add/update
  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- UPDATE ---
    if (editing) {
      await fetch(`${apiUrl}/${formData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setEditing(false);
    }

    // --- CREATE ---
    else {
      await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }

    // reset form
    setFormData({
      id: "",
      name: "",
      standard: "",
      father_name: "",
    });

    fetchStudents();
  };

  // Fill form when editing
  const handleEdit = (student) => {
    setEditing(true);
    setFormData({
      id: student.id,
      name: student.name,
      standard: student.standard,
      father_name: student.father_name,
    });
  };

  // Delete student
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
      fetchStudents();
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Student Management System</h1>

      {/* Form */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header">
          {editing ? "Edit Student" : "Add Student"}
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">

            {/* ID */}
            <div className="col-md-2">
              <input
                type="number"
                name="id"
                placeholder="ID"
                className="form-control"
                value={formData.id}
                onChange={handleChange}
                required
                disabled={editing}   // Cannot change ID during update
              />
            </div>

            {/* Name */}
            <div className="col-md-3">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Standard */}
            <div className="col-md-2">
              <input
                type="number"
                name="standard"
                placeholder="Standard"
                className="form-control"
                value={formData.standard}
                onChange={handleChange}
                required
              />
            </div>

            {/* Father Name */}
            <div className="col-md-3">
              <input
                type="text"
                name="father_name"
                placeholder="Father Name"
                className="form-control"
                value={formData.father_name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Button */}
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                {editing ? "Update" : "Add"}
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Table */}
      <h3>Students List</h3>
      <table className="table table-striped table-hover shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Standard</th>
            <th>Father Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.standard}</td>
              <td>{s.father_name}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(s)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default App;
