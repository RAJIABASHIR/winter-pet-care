import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/auth-context";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="navbar bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="navbar-start">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" className="w-8 h-8" alt="logo" />
          <span className="font-bold text-lg">Winter-Pet-Care</span>
        </Link>
      </div>
      <div className="navbar-center hidden md:block">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to="/" end className="hover:text-sky-600">
              Home
            </NavLink>
          </li>
          <li>
            <a href="/#services" className="hover:text-sky-600">
              Services
            </a>
          </li>
          <li>
            <NavLink to="/profile" className="hover:text-sky-600">
              My Profile
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        {!user ? (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-ghost">
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary">
              Register
            </Link>
          </div>
        ) : (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  src={user.photoURL || "https://i.pravatar.cc/100?img=12"}
                  alt="avatar"
                />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-white rounded-box w-52"
            >
              <li className="text-sm px-2 py-1 opacity-70">
                {user.displayName || user.email}
              </li>
              <li>
                <Link to="/profile" className="hover:text-sky-600">
                  My Profile
                </Link>
              </li>
              <li>
                <button onClick={logout} className="hover:text-sky-600">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}