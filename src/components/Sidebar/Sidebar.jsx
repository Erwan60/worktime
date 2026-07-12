import { NavLink } from "react-router-dom";
import "./Sidebar.css";


function Sidebar(){

return (

<aside className="sidebar">

<h2>⏱ WorkTime</h2>


<nav>

<NavLink to="/">
🏠 Dashboard
</NavLink>


<NavLink to="/schedule">
📅 Horaires
</NavLink>


<NavLink to="/salary">
💶 Salaire
</NavLink>


<NavLink to="/statistics">
📊 Statistiques
</NavLink>


<NavLink to="/exports">
📄 Exports
</NavLink>


<NavLink to="/profile">
👤 Profil
</NavLink>


</nav>


</aside>

)

}


export default Sidebar;