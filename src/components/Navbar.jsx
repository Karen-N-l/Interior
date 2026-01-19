import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/elegance.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHomeClick = () => {
    if (location.pathname !== "/") navigate("/");
    setOpen(false);
  };

  const handleContactClick = () => {
    if (location.pathname !== "/contact") navigate("/contact");
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 px-4 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="w-full">
        <div
          className={`relative overflow-hidden bg-gradient-to-r from-emerald-50 via-white to-teal-50 backdrop-blur-xl rounded-full px-6 md:px-12 lg:px-16 py-4 md:py-6 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "shadow-2xl border border-emerald-100/50"
              : "shadow-xl"
          }`}
        >
          {/* Logo */}
          <div
            className="relative flex items-center gap-3 group cursor-pointer"
            onClick={handleHomeClick}
          >
            <img
              src={logo}
              alt="Elegance Logo"
              className="relative w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 transform group-hover:scale-110 transition-all duration-300"
            />
            <span className="text-lg md:text-2xl lg:text-3xl font-black bg-gradient-to-r from-emerald-700 via-teal-600 to-green-700 bg-clip-text text-transparent tracking-tight group-hover:tracking-wide transition-all duration-300">
              Elegance
            </span>
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-12 relative">
            <li className="relative group cursor-pointer">
              <span
                onClick={handleHomeClick}
                className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-700 group-hover:text-emerald-600 transition-colors duration-300"
              >
                Home
              </span>
            </li>
            <li className="relative group cursor-pointer">
              <Link
                to="/about"
                className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-700 group-hover:text-emerald-600 transition-colors duration-300"
              >
                About Us
              </Link>
            </li>
            <li className="relative group cursor-pointer">
              <span
                onClick={handleContactClick}
                className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-700 group-hover:text-emerald-600 transition-colors duration-300"
              >
                Contact
              </span>
            </li>
          </ul>

          {/* Desktop Button */}
          <div className="hidden md:flex relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg opacity-50"></div>
            <button
              onClick={handleContactClick}
              className="relative px-6 md:px-8 lg:px-10 py-3 lg:py-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-base md:text-lg font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 transform"
            >
              Join Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center text-emerald-700 transition-all duration-300 hover:bg-emerald-50 rounded-full"
            onClick={() => setOpen(!open)}
          >
            <div className="relative w-6 h-5 flex flex-col justify-center items-center">
              <span
                className={`absolute h-0.5 w-6 bg-emerald-700 transform transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-2"
                }`}
              ></span>
              <span
                className={`h-0.5 w-6 bg-emerald-700 transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`absolute h-0.5 w-6 bg-emerald-700 transform transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-2"
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
            open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <div className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 backdrop-blur-xl shadow-2xl rounded-3xl py-8 px-6 flex flex-col items-center gap-6 border border-emerald-100/50">
            <span
              onClick={handleHomeClick}
              className="text-xl font-bold text-gray-700 cursor-pointer hover:text-emerald-600 transition-all duration-300"
            >
              Home
            </span>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="text-xl font-bold text-gray-700 cursor-pointer hover:text-emerald-600 transition-all duration-300"
            >
              About Us
            </Link>
            <span
              onClick={handleContactClick}
              className="text-xl font-bold text-gray-700 cursor-pointer hover:text-emerald-600 transition-all duration-300"
            >
              Contact
            </span>

            <button
              onClick={handleContactClick}
              className="px-10 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:scale-105"
            >
              Join Us
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
