import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Employees from "./components/Employees";
import AddEmployee from "./components/AddEmployee";
import api from "./api";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [activePage, setActivePage] = useState("dashboard");

  // Fetch employees from backend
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

  // Dashboard calculations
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
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <main className="main-content">

        {/* ================= DASHBOARD ================= */}
        {activePage === "dashboard" && (
          <>
            <header className="topbar">
              <div>
                <h1>Dashboard</h1>
                <p>
                  Welcome to Employee Management System
                </p>
              </div>
            </header>

            {/* Dashboard Cards */}
            <section className="cards">

              <div className="card">
                <div className="card-icon">
                  👥
                </div>

                <div>
                  <p>Total Employees</p>
                  <h2>{employees.length}</h2>
                </div>
              </div>

              <div className="card">
                <div className="card-icon">
                  🏢
                </div>

                <div>
                  <p>Departments</p>
                  <h2>{departments}</h2>
                </div>
              </div>

              <div className="card">
                <div className="card-icon">
                  💰
                </div>

                <div>
                  <p>Total Salary</p>
                  <h2>
                    ₹{totalSalary.toLocaleString("en-IN")}
                  </h2>
                </div>
              </div>

            </section>

            {/* Recent Employees */}
            <section className="table-section">

              <div className="section-header">

                <div>
                  <h2>Recent Employees</h2>
                  <p>
                    Employee records from the database
                  </p>
                </div>

                <button
                  className="add-btn"
                  onClick={() =>
                    setActivePage("add-employee")
                  }
                >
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

                    {employees.length > 0 ? (
                      employees.map((employee) => (
                        <tr
                          key={employee.employee_id}
                        >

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
                            ₹
                            {Number(
                              employee.salary
                            ).toLocaleString("en-IN")}
                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="empty-message"
                        >
                          No employees found
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            </section>
          </>
        )}

        {/* ================= EMPLOYEES ================= */}
        {activePage === "employees" && (
          <>
            <header className="topbar">
              <div>
                <h1>Employees</h1>
                <p>
                  View and manage all employee records
                </p>
              </div>
            </header>

            <Employees
              employees={employees}
              onEmployeesChange={fetchEmployees}
            />
          </>
        )}

        {/* ================= ADD EMPLOYEE ================= */}
        {activePage === "add-employee" && (
          <>
            <header className="topbar">
              <div>
                <h1>Add Employee</h1>
                <p>
                  Add a new employee to the system
                </p>
              </div>
            </header>

            <AddEmployee
              onEmployeeAdded={() => {
                fetchEmployees();
                setActivePage("employees");
              }}
            />
          </>
        )}

      </main>

    </div>
  );
}

export default App;