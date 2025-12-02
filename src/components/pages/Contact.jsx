import React from "react";
import { Link } from "react-router-dom";
import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

const Contact = () => {
  return (
    <>
      {/* Hero Banner */}
      <div className="section-banner relative flex items-center justify-center text-center h-[90vh]">
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-1 absolute"
          alt=""
        />
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-2 absolute"
          alt=""
        />
        <img
          src={Element1}
          className="w-full h-full section-banner-element-3 absolute"
          alt=""
        />
        <img
          src={Element2}
          className="w-full h-full section-banner-element-4 absolute"
          alt=""
        />
        <img
          src={Element3}
          className="w-full h-full section-banner-element-5 absolute"
          alt=""
        />
        <div className="section-banner-content flex flex-col items-center justify-center text-center z-[55]">
          <h1 className="text-4xl md:text-7xl font-semibold">Get In Touch</h1>
          <div className="mt-6 md:mt-10 bg-[#d5f1f1] w-[250px] p-2 text-base md:text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;
            <span className="text-gray-500">Contact Us</span>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <section className="bg-[#f9fefe] py-20 w-full px-5 md:px-[100px]">
        <div className="w-full bg-white rounded-[20px] border border-gray-300 shadow-xl relative z-[10] p-6 md:p-10">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1d2b3a]">
                  First name
                </label>
                <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 ring-[#10b4d1] transition-all duration-200">
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]"
                    required
                  />
                  <i className="ri-user-line text-[#10b4d1] text-xl ml-2"></i>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1d2b3a]">
                  Last name
                </label>
                <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 ring-[#10b4d1] transition-all duration-200">
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]"
                    required
                  />
                  <i className="ri-user-line text-[#10b4d1] text-xl ml-2"></i>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1d2b3a]">
                  E-mail
                </label>
                <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 ring-[#10b4d1] transition-all duration-200">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]"
                    required
                  />
                  <i className="ri-mail-line text-[#10b4d1] text-xl ml-2"></i>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1d2b3a]">
                  Phone
                </label>
                <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 ring-[#10b4d1] transition-all duration-200">
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]"
                    required
                  />
                  <i className="ri-phone-line text-[#10b4d1] text-xl ml-2"></i>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold uppercase text-[#1d2b3a]">
                Message
              </label>
              <textarea
                rows="6"
                placeholder="Your message..."
                className="w-full bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-4 resize-none outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]/60 focus:ring-2 focus:ring-[#10b4d1] transition-all duration-200"
                required
              ></textarea>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-6">
              <p className="text-sm text-[#1d2b3a]/80 italic mb-4 md:mb-0">
                We'll get back to you as soon as possible.
              </p>
              <button
                type="submit"
                className="bg-[#f2c94c] hover:bg-[#e6b326] text-white px-8 py-3 rounded-full font-semibold tracking-wider hover:scale-105 transition-transform duration-300"
              >
                SEND
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="w-full bg-gradient-to-br from-[#e0f7fa] via-[#f3fcfd] to-[#e0f7fa] px-8 lg:px-[12%] py-20">
        <div className="mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="backdrop-blur-sm bg-white/80 shadow-xl rounded-[20px] p-8 flex flex-col items-start gap-3">
              <div className="bg-[#e8fafc] text-[#10b4d1] h-[60px] w-[60px] rounded-full flex items-center justify-center text-3xl">
                <i className="ri-phone-line"></i>
              </div>
              <h4 className="text-[#1d2b3a] font-bold text-xl">
                +91 (842) 385 28 04
              </h4>
              <p className="text-base text-[#1d2b3a]/70">
                Call us anytime — available 24/7
              </p>
            </div>

            <div className="backdrop-blur-sm bg-white/80 shadow-xl rounded-[20px] p-8 flex flex-col items-start gap-3">
              <div className="bg-[#e8fafc] text-[#10b4d1] h-[60px] w-[60px] rounded-full flex items-center justify-center text-3xl">
                <i className="ri-mail-line"></i>
              </div>
              <h4 className="text-[#1d2b3a] font-bold text-xl">
                example@info.com
              </h4>
              <p className="text-base text-[#1d2b3a]/70">
                Reach out via email
              </p>
            </div>

            <div className="backdrop-blur-sm bg-white/80 shadow-xl rounded-[20px] p-8 flex flex-col items-start gap-3">
              <div className="bg-[#e8fafc] text-[#10b4d1] h-[60px] w-[60px] rounded-full flex items-center justify-center text-3xl">
                <i className="ri-map-pin-line"></i>
              </div>
              <h4 className="text-[#1d2b3a] font-bold text-xl">
                Wharf St. 7584, Some City
              </h4>
              <p className="text-base text-[#1d2b3a]/70">
                Visit our office
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-[20px] overflow-hidden shadow-xl">
            {/* Replace with your actual Google Maps embed URL */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293802187!2d-73.98784198458985!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1712345678901!5m2!1sen!2sus"
              width="100%"
              height="600"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;