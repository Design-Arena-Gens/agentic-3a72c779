import { useMemo } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Dashboard", path: "/dashboard", protected: true },
  { label: "Remedies", path: "/remedies" },
  { label: "Chatbot", path: "/chatbot" },
];

const activeClass =
  "text-forest font-semibold after:block after:h-0.5 after:w-full after:bg-forest after:mt-1";

const baseClass =
  "px-3 py-2 text-sm font-medium text-earth transition hover:text-forest";

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const filteredItems = useMemo(
    () =>
      navItems.filter((item) => !item.protected || isAuthenticated),
    [isAuthenticated]
  );

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="font-display text-xl font-semibold text-forest tracking-wide"
        >
          AnnapurnaAI
        </Link>
        <nav className="hidden items-center space-x-1 md:flex">
          {filteredItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm font-medium text-forest md:block">
                {location.pathname === "/dashboard"
                  ? "स्वास्थ्यम्"
                  : "सत्त्वम्"}
              </span>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-sand shadow-card transition hover:bg-moss"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-sand shadow-card transition hover:bg-moss"
            >
              Login
            </Link>
          )}
        </div>
      </div>
      <nav className="flex gap-2 border-t border-forest/10 px-4 py-2 md:hidden">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex-1 rounded-full border border-forest/20 px-2 py-2 text-center text-xs font-semibold ${
                isActive ? "bg-forest text-sand" : "text-earth"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};
