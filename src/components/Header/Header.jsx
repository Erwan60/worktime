import "./Header.css";
import { FaUserCircle } from "react-icons/fa";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        ⏰ WorkTime
      </div>

      <div className="profile">
        <FaUserCircle size={32}/>
      </div>

    </header>
  );
}

export default Header;