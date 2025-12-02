import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import socialIcon1 from "../../assets/social-icon-1.svg";
import socialIcon2 from "../../assets/social-icon-2.svg";
import socialIcon3 from "../../assets/social-icon-3.svg";
import socialIcon4 from "../../assets/social-icon-4.svg";

const Footer = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="px-[5%]">
      <footer className="bg-white px-[7%] py-[100px]">
        {/* Top Section: Logo, Newsletter & Navigation */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-10 pb-[50px] border-b border-gray-400">
          {/* Brand & Newsletter */}
          <div className="lg:w-7/12">
            <Link to="/" className="text-4xl font-bold font-bricolage text-black">
              Hotel <span className="text-blue-600">G</span>
            </Link>
            <p className="mt-5 font-light tracking-wide text-gray-700">
              Subscribe to our newsletter:
            </p>
            <div className="mt-5 flex items-center bg-blue-50 px-5 py-2 w-full max-w-md rounded-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent flex-1 outline-none placeholder:text-gray-600 text-sm"
              />
              <i className="ro-arrow-right-line text-xl bg-yellow-300 w-[40px] h-[40px] flex items-center justify-center rounded-full cursor-pointer"></i>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:w-6/12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <nav className="flex flex-col gap-3">
                  <Link
                    to="/"
                    className="text-xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition"
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="text-xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition"
                  >
                    About Hotel
                  </Link>
                  <Link
                    to="/rooms"
                    className="text-xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition"
                  >
                    Rooms
                  </Link>
                  <Link
                    to="/blogs"
                    className="text-xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition"
                  >
                    Blog
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition"
                  >
                    Contact
                  </Link>
                </nav>
              </div>
              <div>
                <nav className="flex flex-col gap-2">
                  <Link
                    to="/careers"
                    className="font-normal font-bricolage text-[#204f5e] hover:text-[#ecb934] transition"
                  >
                    Careers
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Social, Copyright & Addresses */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-10 pt-[150px]">
          {/* Social Icons & Copyright */}
          <div className="lg:w-7/12">
            <div className="flex items-center gap-3">
              <img
                src={socialIcon1}
                className="bg-blue-100 p-2 rounded-full hover:bg-[#00c3ff] cursor-pointer transition"
                alt="Social media icon 1"
              />
              <img
                src={socialIcon2}
                className="bg-blue-100 p-2 rounded-full hover:bg-[#00c3ff] cursor-pointer transition"
                alt="Social media icon 2"
              />
              <img
                src={socialIcon3}
                className="bg-blue-100 p-2 rounded-full hover:bg-[#00c3ff] cursor-pointer transition"
                alt="Social media icon 3"
              />
              <img
                src={socialIcon4}
                className="bg-blue-100 p-2 rounded-full hover:bg-[#00c3ff] cursor-pointer transition"
                alt="Social media icon 4"
              />
            </div>
            <p className="mt-5 font-light tracking-wide text-gray-700">
              &copy; 2025 All Rights Reserved{" "}
              <span className="text-blue-800">K2infocom</span>
            </p>
          </div>

          {/* Contact Addresses */}
          <div className="lg:w-6/12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="w-2/3">
                <h5 className="font-semibold text-2xl">Spain</h5>
                <p className="mt-4">
                  71 South Los Carneros Road, California<br />
                  +51 174 705 812
                </p>
              </div>
              <div className="w-2/3">
                <h5 className="font-semibold text-2xl">Argentina</h5>
                <p className="mt-4">
                  Leehove 40, 2678 MC De Lier, Netherlands<br />
                  +31 174 705 811
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;