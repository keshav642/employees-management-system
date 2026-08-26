import { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees/");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary),
    0
  );

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">E</div>

          <div>
            <h2>Employee</h2>
            <span>Management</span>
          </div>
        </div>

        <nav>
          <a className="active">Dashboard</a>
          <a>Employees</a>
          <a>Add Employee</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to Employee Management System</p>
          </div>
        </header>

        {/* Dashboard Cards */}
        <section className="cards">

          <div className="card">
            <div className="card-icon">👥</div>

            <div>
              <p>Total Employees</p>
              <h2>{employees.length}</h2>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">🏢</div>

            <div>
              <p>Departments</p>
              <h2>{departments}</h2>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">💰</div>

            <div>
              <p>Total Salary</p>
              <h2>
                ₹{totalSalary.toLocaleString("en-IN")}
              </h2>
            </div>
          </div>

        </section>

        {/* Employee Table */}
        <section className="table-section">

          <div className="section-header">
            <div>
              <h2>Recent Employees</h2>
              <p>Employee records from the database</p>
            </div>

            <button className="add-btn">
              + Add Employee
            </button>
          </div>

          <div className="table-container">
            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Salary</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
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
                      <span className="department">
                        {employee.department}
                      </span>
                    </td>

                    <td>
                      {employee.designation}
                    </td>

                    <td>
                      ₹{Number(employee.salary).toLocaleString("en-IN")}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </section>

      </main>
    </div>
  );
}

export default App;