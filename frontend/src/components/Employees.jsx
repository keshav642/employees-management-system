import { useState } from "react";
import api from "../api";
import "./Employees.css";

function Employees({ employees, onEmployeesChange }) {
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  // Search employees
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    return (
      employee.name?.toLowerCase().includes(searchText) ||
      employee.email?.toLowerCase().includes(searchText) ||
      employee.department?.toLowerCase().includes(searchText) ||
      employee.designation?.toLowerCase().includes(searchText) ||
      employee.phone?.toLowerCase().includes(searchText)
    );
  });

  // Delete employee
  const handleDelete = async (employeeId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/employees/${employeeId}`);

      alert("Employee deleted successfully!");

      setViewingEmployee(null);
      setEditingEmployee(null);

      onEmployeesChange();
    } catch (error) {
      console.error("Error deleting employee:", error);

      alert(
        error.response?.data?.detail ||
        "Failed to delete employee"
      );
    }
  };

  // Open edit form
  const handleEdit = (employee) => {
    setViewingEmployee(null);

    setEditingEmployee({
      ...employee,
    });
  };

  // Handle edit form changes
  const handleEditChange = (event) => {
    setEditingEmployee({
      ...editingEmployee,
      [event.target.name]: event.target.value,
    });
  };

  // Update employee
  const handleUpdate = async (event) => {
    event.preventDefault();

    try {
      await api.put(
        `/employees/${editingEmployee.employee_id}`,
        {
          name: editingEmployee.name,
          email: editingEmployee.email,
          phone: editingEmployee.phone,
          department: editingEmployee.department,
          designation: editingEmployee.designation,
          salary: Number(editingEmployee.salary),
          joining_date: editingEmployee.joining_date,
        }
      );

      alert("Employee updated successfully!");

      setEditingEmployee(null);

      onEmployeesChange();
    } catch (error) {
      console.error("Error updating employee:", error);

      alert(
        error.response?.data?.detail ||
        "Failed to update employee"
      );
    }
  };

  // Open employee details
  const handleView = (employee) => {
    setEditingEmployee(null);

    setViewingEmployee(employee);
  };

  return (
    <section className="employees-page">

      {/* Page Header */}
      <div className="employees-header">
        <div>
          <h1>Employees</h1>
          <p>Manage all employee records</p>
        </div>
      </div>

      {/* Search */}
      <div className="employees-toolbar">

        <input
          type="text"
          placeholder="Search by name, email, department..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <span>
          {filteredEmployees.length} employee(s)
        </span>

      </div>

      {/* Employee Table */}
      <div className="employees-table-container">

        <table className="employees-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Joining Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredEmployees.length > 0 ? (

              filteredEmployees.map((employee) => (

                <tr key={employee.employee_id}>

                  <td>
                    #{employee.employee_id}
                  </td>

                  <td className="employee-name">
                    {employee.name}
                  </td>

                  <td>
                    {employee.email}
                  </td>

                  <td>
                    {employee.phone || "-"}
                  </td>

                  <td>
                    <span className="department">
                      {employee.department}
                    </span>
                  </td>

                  <td>
                    {employee.designation}
                  </td>

                  <td>
                    ₹
                    {Number(employee.salary).toLocaleString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    {employee.joining_date}
                  </td>

                  <td className="action-buttons">

                    {/* View */}
                    <button
                      className="view-btn"
                      onClick={() => handleView(employee)}
                    >
                      View
                    </button>

                    {/* Edit */}
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>

                    {/* Delete */}
                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(employee.employee_id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td
                  colSpan="9"
                  className="no-employees"
                >
                  No employees found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Employee Details */}
      {viewingEmployee && (

        <div className="employee-details-section">

          <div className="details-header">

            <div>
              <h2>Employee Details</h2>

              <p>
                Employee #{viewingEmployee.employee_id}
              </p>
            </div>

            <button
              className="close-btn"
              onClick={() => setViewingEmployee(null)}
            >
              ✕
            </button>

          </div>

          <div className="details-grid">

            <div className="detail-item">
              <span>Employee ID</span>
              <strong>
                #{viewingEmployee.employee_id}
              </strong>
            </div>

            <div className="detail-item">
              <span>Name</span>
              <strong>
                {viewingEmployee.name}
              </strong>
            </div>

            <div className="detail-item">
              <span>Email</span>
              <strong>
                {viewingEmployee.email}
              </strong>
            </div>

            <div className="detail-item">
              <span>Phone</span>
              <strong>
                {viewingEmployee.phone || "-"}
              </strong>
            </div>

            <div className="detail-item">
              <span>Department</span>
              <strong>
                {viewingEmployee.department}
              </strong>
            </div>

            <div className="detail-item">
              <span>Designation</span>
              <strong>
                {viewingEmployee.designation}
              </strong>
            </div>

            <div className="detail-item">
              <span>Salary</span>
              <strong>
                ₹
                {Number(
                  viewingEmployee.salary
                ).toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="detail-item">
              <span>Joining Date</span>
              <strong>
                {viewingEmployee.joining_date}
              </strong>
            </div>

          </div>

          <div className="details-actions">

            <button
              className="edit-btn"
              onClick={() =>
                handleEdit(viewingEmployee)
              }
            >
              Edit Employee
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                handleDelete(
                  viewingEmployee.employee_id
                )
              }
            >
              Delete Employee
            </button>

          </div>

        </div>

      )}

      {/* Edit Employee */}
      {editingEmployee && (

        <div className="edit-form-section">

          <div className="edit-form-header">

            <div>
              <h2>Edit Employee</h2>

              <p>
                Update employee #
                {editingEmployee.employee_id}
              </p>
            </div>

            <button
              className="close-btn"
              onClick={() =>
                setEditingEmployee(null)
              }
            >
              ✕
            </button>

          </div>

          <form
            onSubmit={handleUpdate}
            className="edit-employee-form"
          >

            <div className="form-group">
              <label>Name</label>

              <input
                type="text"
                name="name"
                value={editingEmployee.name}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                value={editingEmployee.email}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone</label>

              <input
                type="text"
                name="phone"
                value={editingEmployee.phone || ""}
                onChange={handleEditChange}
              />
            </div>

            <div className="form-group">
              <label>Department</label>

              <input
                type="text"
                name="department"
                value={editingEmployee.department}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Designation</label>

              <input
                type="text"
                name="designation"
                value={editingEmployee.designation}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Salary</label>

              <input
                type="number"
                name="salary"
                value={editingEmployee.salary}
                onChange={handleEditChange}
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
                value={editingEmployee.joining_date}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="edit-form-buttons">

              <button
                type="button"
                className="cancel-btn"
                onClick={() =>
                  setEditingEmployee(null)
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="update-btn"
              >
                Update Employee
              </button>

            </div>

          </form>

        </div>

      )}

    </section>
  );
}

export default Employees;