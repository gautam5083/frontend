import React from "react";
import { Link, useLocation } from "react-router-dom";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState, useEffect } from "react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar  */}
      <nav
        className={`navbar bg-white px-[8%] h-[100px] w-full fixed top-5 left-0 lg:left-10 rounded-2xl lg:w-[95%] flex justify-between items-center z-[9999] transition-all duration-300 ${
          isScrolled ? "bg-[#111111] shadow-md" : "bg-transparent"
        }`}
      >
        <Link to="/" className="text-4xl font-bold logo font-bricolage">
          Hotel <span className="text-blue-600">G</span>
        </Link>

        {/* Menu  */}
        <ul
          className={`menu flex-col lg:flex-row lg:flex absolute lg:static top-full left-0 w-full lg:w-auto bg-white md:pl-5 md:py-4 lg:bg-transparent z-50 transition-all duration-300 ease-in-out overflow-hidden ${
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          } lg:max-h-full lg:opacity-100 gap-10 text-sm font-medium `}
        >
          <li>
            <Link
              to="/"
              className="uppercase text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0 lg:py-0"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="uppercase text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0 lg:py-0"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="uppercase text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0 lg:py-0"
            >
              Service
            </Link>
          </li>
          <li>
            <Link
              to="/rooms"
              className="uppercase text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0 lg:py-0"
            >
              Rooms
            </Link>
          </li>
          <li>
            <Link
              to="/blogs"
              className="uppercase text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0 lg:py-0"
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="uppercase text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0 lg:py-0"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right side buttons  */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModelOpen(true)}
            className="btn custom-btn bg-[#ecb934] flex items-center lg:py-4 lg:px-4 py-4 px-4 rounded-full gap-3 text-white uppercase tracking-widest"
          >
            <span className="hidden lg:block">Book Now</span>
          </button>

          {/* Mobile menu Toggle  */}
          <div className="lg:hidden block">
            <button onClick={() => setIsOpen(!isOpen)}>
              <i
                className={`ri-menu-line text-4xl transition ${
                  isOpen ? "hidden" : "block"
                }`}
              ></i>
              <i
                className={`ri-close-line text-4xl transition ${
                  isOpen ? "block" : "hidden"
                }`}
              ></i>
            </button>
          </div>
        </div>

        {/* Modal form  */}
        {isModelOpen && (
          <div className="fixed nav-form inset-0 z-[999] flex items-center justify-center bg-[rgba(32,79,94,.9)]">
            <div className="bg-white w-full max-w-[500px] p-[40px] rounded-[15px] shadow-lg relative">
              <button
                onClick={() => setIsModelOpen(false)}
                className="absolute hover:bg-[#ecb934] hover:text-white transition duration-300 top-4 right-4 rounded-[50%] w-[50px] h-[50px] flex items-center justify-center text-xl text-black font-bold bg-[#eafbfb]"
              >
                <span className="bi bi-x-lg"></span>
              </button>
              <h2 className="text-3xl font-semibold mb-12">Search</h2>

              <form className="space-y-10">
                <div className="mb-10 relative">
                  <label
                    htmlFor=""
                    className="block text-sm font-[500] text-[#204f5e] tracking-widest uppercase mb-2"
                  >
                    Check In
                  </label>
                  <DatePicker
                    selected={checkInDate}
                    onChange={(date) => setCheckInDate(date)}
                    placeholderText="Select Check-in Date"
                    className="w-full p-3 h-[60px] bg-[#eafbfb] rounded border border-[#d5f1f1] outline-none"
                    dateFormat="dd/MM/yyyy"
                  />
                  <i className="ri-calendar-line absolute right-3 top-1/2 transform -translate-y-1/2"></i>
                </div>
                <div className="mb-10 relative">
                  <label
                    htmlFor=""
                    className="block text-sm font-[500] text-[#204f5e] tracking-widest uppercase mb-2"
                  >
                    Check Out
                  </label>
                  <DatePicker
                    selected={checkOutDate}
                    onChange={(date) => setCheckOutDate(date)}
                    placeholderText="Select Check-out Date"
                    className="w-full p-3 h-[60px] bg-[#eafbfb] rounded border border-[#d5f1f1] outline-none"
                    dateFormat="dd/MM/yyyy"
                  />
                  <i className="ri-calendar-line absolute right-3 top-1/2 transform -translate-y-1/2"></i>
                </div>
                <div className="mb-10 relative">
                  <label
                    htmlFor=""
                    className="block text-sm font-[500] text-[#204f5e] tracking-widest uppercase mb-2"
                  >
                    Adults
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    min="1"
                    className="w-full p-3 h-[60px] bg-[#eafbfb] rounded border border-[#d5f1f1] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-sky-400 text-white py-3 px-5 rounded-full w-full uppercase tracking-widest"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Nav;