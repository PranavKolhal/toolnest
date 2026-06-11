import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">ToolNest</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cgpa-calculator">CGPA</Link>
        <Link to="/attendance-calculator">Attendance</Link>
        <Link to="/percentage-calculator">Percentage</Link>
        <Link to="/sgpa-calculator">SGPA</Link>
      </div>
    </nav>
  );
}

export default Navbar;