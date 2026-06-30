import { NavLink } from "react-router-dom"
import './Navbar.css'
import { questionContext } from "../context/QuestionContext";
import { useContext } from "react";

export default function Navbar() {
    const navItems = [
  { name: "Dashboard", path: "/" },
  { name: "Questions", path: "/questions" },
  { name: "Bookmarks", path: "/bookmarks" },
  { name: "Analytics", path: "/analytics" }

];
const {toggleTheme} = useContext(questionContext);

  return (
<nav className="navbar navbar-expand-lg bg-body shadow-sm py-3">  <div className="container">
 <NavLink
    to="/"
    end
    className="navbar-brand d-flex align-items-center text-decoration-none"
>
    <i className="bi bi-book-half fs-3 text-primary me-2"></i>
    <span className="navbar-brand text-body">
    Interview Prep Hub
</span>
</NavLink>
   <div className="d-flex align-items-center flex-grow-1">
    <ul className="navbar-nav mx-auto">
  {navItems.map((item) => (
    <li key={item.path} className="nav-item mx-2">
      <NavLink
        to={item.path}
        end={item.path === "/"}
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        {item.name}
      </NavLink>
    </li>
  ))}
</ul>
<div className="ms-auto">
  <button className="btn btn-outline-secondary rounded-circle"
  onClick={toggleTheme}>
        <i className="bi bi-moon-fill"></i>
    </button>
</div>    </div>
  </div>
</nav>
)
}

