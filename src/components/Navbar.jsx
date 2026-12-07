import { NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.dispatchEvent(new CustomEvent("portfolio:reset-home"));
    }
  };

  return (
    <header className="header pl-4 pr-[4.25rem] sm:px-4 gap-2 pointer-events-none">
      <NavLink
        to="/"
        onClick={handleHomeClick}
        className="pointer-events-auto px-3 sm:px-3.5 h-10 rounded-xl bg-white/85 backdrop-blur-md border border-white/70 items-center justify-center flex text-sm sm:text-base font-bold shadow-md hover:bg-white transition shrink-0"
      >
        <p className="blue-gradient_text">Home</p>
      </NavLink>

      <nav className="pointer-events-auto sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center gap-2.5 sm:gap-5 text-xs sm:text-base font-medium bg-white/85 backdrop-blur-md border border-white/70 px-3 sm:px-4 h-10 rounded-xl shadow-md">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-slate-700 hover:text-blue-600 transition"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-slate-700 hover:text-blue-600 transition"
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-slate-700 hover:text-blue-600 transition"
          }
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
