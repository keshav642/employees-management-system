import { useState } from "react";
import api from "../api";
import "./AddEmployee.css";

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
  const [messageType, setMessageType] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setMessage("");
    setMessageType("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (Number(formData.salary) < 0) {
      setMessage("Salary cannot be negative.");
      setMessageType("error");
      return;
    }

    try {
      await api.post("/employees/", {
        ...formData,
        salary: Number(formData.salary),
      });

      setMessage("Employee added successfully!");
      setMessageType("success");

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
        error.response?.data?.detail ||
        "Failed to add employee"
      );

      setMessageType("error");
    }
  };

  return (
    <section className="form-section">

      <div className="form-header">
        <div>
          <h2>Add New Employee</h2>
          <p>Enter employee information below</p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="employee-form"
      >

        <div className="form-group">
          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>

          <input
            id="phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>

          <input
            id="department"
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g. IT, HR, Finance"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="designation">Designation</label>

          <input
            id="designation"
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="e.g. Software Developer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary</label>

          <input
            id="salary"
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
          <label htmlFor="joining_date">
            Joining Date
          </label>

          <input
            id="joining_date"
            type="date"
            name="joining_date"
            value={formData.joining_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">

          <button
            type="submit"
            className="submit-btn"
          >
            Add Employee
          </button>

        </div>

      </form>

      {message && (
        <div className={`form-message ${messageType}`}>
          {message}
        </div>
      )}

    </section>
  );
}

export default AddEmployee;