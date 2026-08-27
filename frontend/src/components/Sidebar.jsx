import "./Sidebar.css";

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <div className="logo">

        <div className="logo-icon">
          E
        </div>

        <div className="logo-text">
          <h2>Employee</h2>
          <span>Management</span>
        </div>

      </div>

      <nav className="sidebar-nav">

        <button
          className={
            activePage === "dashboard"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setActivePage("dashboard")}
        >
          <span className="nav-icon">▦</span>
          Dashboard
        </button>

        <button
          className={
            activePage === "employees"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setActivePage("employees")}
        >
          <span className="nav-icon">👥</span>
          Employees
        </button>

        <button
          className={
            activePage === "add-employee"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setActivePage("add-employee")}
        >
          <span className="nav-icon">＋</span>
          Add Employee
        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;