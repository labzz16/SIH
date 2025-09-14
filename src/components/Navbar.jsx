import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSession, clearSession } from "../utils/storage";

export default function Navbar() {
  const navigate = useNavigate();
  const session = getSession();

  const logout = () => {
    clearSession();
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-8 py-4 shadow bg-white">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-sky-600">🌊 Sea</span>
          <span className="text-2xl font-bold text-gray-800">Sentinel</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <Link to="/" className="text-gray-600 hover:text-sky-600">Dashboard</Link>
        <Link to="/live-map" className="text-gray-600 hover:text-sky-600">Live Map</Link>
        <Link to="/reports" className="text-gray-600 hover:text-sky-600">Reports</Link>
        <Link to="/community" className="text-gray-600 hover:text-sky-600">Community</Link>
      </div>

      <div className="flex items-center gap-3">
        {!session ? (
          <>
            <Link to="/login" className="px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-100">Login</Link>
            <Link to="/signup" className="px-3 py-2 rounded-md bg-sky-500 text-white hover:bg-sky-600">Sign Up</Link>
          </>
        ) : (
          <>
            <div className="text-sm text-gray-700 mr-2">{session.name} <span className="text-xs text-gray-500">({session.role})</span></div>
            <button onClick={logout} className="px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-100">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
