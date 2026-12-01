import { NavLink } from "react-router-dom";

const Navigation = () => {
  return (
    <nav className="top-nav">
      <div className="brand">My Notes App</div>
      <NavLink className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`} to="/" end>
        <span className="nav-icon home-icon" aria-hidden="true"></span>
        ALL NOTES
      </NavLink>
      <NavLink className="nav-item" to="/note/new">
        <span className="nav-icon plus-icon" aria-hidden="true"></span>
        ADD NOTE
      </NavLink>
      <NavLink className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`} to="/categories">
        <span className="nav-icon category-icon" aria-hidden="true"></span>
        CATEGORIES
      </NavLink>
    </nav>
  );
};

export default Navigation;
