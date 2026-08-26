import { useState } from "react";
import api from "../api";

function AddEmployee({ onEmployeeAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await api.post("/employees/", {
        ...formData,
        salary: Number(formData.salary),
      });

      setMessage("Employee added successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joining_date: "",
      });

      if (onEmployeeAdded) {
        onEmployeeAdded();
      }
    } catch (error) {
      console.error("Error adding employee:", error);

      setMessage(
        error.response?.data?.detail || "Failed to add employee"
      );
    }
  };

  return (
    <div className="form-section">
      <div className="form-header">
        <h2>Add New Employee</h2>
        <p>Enter employee information below</p>
      </div>

      <form onSubmit={handleSubmit} className="employee-form">

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g. IT"
            required
          />
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="e.g. Software Developer"
            required
          />
        </div>

        <div className="form-group">
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter salary"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Joining Date</label>
          <input
            type="date"
            name="joining_date"
            value={formData.joining_date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Employee
        </button>

      </form>

      {message && (
        <p className="form-message">
          {message}
        </p>
      )}
    </div>
  );
}

export default AddEmployee;