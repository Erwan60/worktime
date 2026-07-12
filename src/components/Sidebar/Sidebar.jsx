import "./Sidebar.css";
import { Link } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUser } from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">WorkTime</h2>

      <nav>
        <Link to="/">
          <FaHome />
          <span>Dashboard</span>
        </Link>

        <Link to="/schedule">
          <FaCalendarAlt />
          <span>Horaires</span>
        </Link>

        <Link to="/profile">
          <FaUser />
          <span>Profil</span>
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;