import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isAdmin }) => {
  const [open, setOpen] = useState(false);
  const isLoggedIn = !!localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          AsadStore
        </Link>

        {/* Hamburger Button (Mobile Menu Toggle) */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="text-gray-700 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6 items-center">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600">
                Login
              </Link>
              <Link to="/register" className="text-gray-700 hover:text-blue-600">
                Sign up
              </Link>
            </>
          ) : (
            <>
              {isAdmin === "true" && (
                <Link to="/admin-dashboard" className="text-gray-700 hover:text-blue-600">
                  Admin Panel
                </Link>
              )}
              <Link to="/cart" className="relative text-gray-700 hover:text-blue-600 text-xl">
                🛒
              </Link>
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {open && (
        <ul className="md:hidden bg-white px-4 pb-4">
          {!isLoggedIn ? (
            <>
              <li className="py-2">
                <Link to="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
              </li>
              <li className="py-2">
                <Link to="/register" onClick={() => setOpen(false)}>
                  Sign up
                </Link>
              </li>
            </>
          ) : (
            <>
              {isAdmin === "true" && (
                <li className="py-2">
                  <Link to="/admin-dashboard" onClick={() => setOpen(false)}>
                    Admin Panel
                  </Link>
                </li>
              )}
              <li className="py-2">
                <Link to="/cart" onClick={() => setOpen(false)}>
                  🛒 Cart
                </Link>
              </li>
              <li className="py-2">
                <button
                  onClick={() => {
                    handleLogout();
                    setOpen(false);
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
