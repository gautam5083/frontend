import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Link, useParams } from "react-router-dom";

import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

import amenit1 from "../../assets/room-amenit-1.svg";
import amenit2 from "../../assets/room-amenit-2.svg";
import amenit3 from "../../assets/room-amenit-3.svg";
import amenit4 from "../../assets/room-amenit-4.svg";

import feature1 from "../../assets/feature-icon-1.svg";
import feature2 from "../../assets/feature-icon-2.svg";
import feature3 from "../../assets/feature-icon-3.svg";
import feature4 from "../../assets/feature-icon-4.svg";
import feature5 from "../../assets/feature-icon-5.svg";
import feature6 from "../../assets/feature-icon-6.svg";

import RoomsData from "../../Rooms.json";

const Checkout = () => {
  const { id } = useParams();
  const room = RoomsData.find((room) => room.id === id);
  const [showModal, setShowModal] = useState(false);

  if (!room) {
    return <div className="text-center py-20 text-xl">Room not found.</div>;
  }

  return (
    <>
      {/* Banner Section */}
      <div className="section-banner  flex-col booking-banner relative flex items-center justify-center text-center h-[90vh] bg-[#f3fdfd] overflow-hidden">
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-1 absolute"
          alt=""
        />{" "}
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-2 absolute"
          alt=""
        />{" "}
        <img
          src={Element1}
          className="w-full h-full section-banner-element-3 absolute"
          alt=""
        />{" "}
        <img
          src={Element2}
          className="w-full h-full section-banner-element-4 absolute"
          alt=""
        />{" "}
        <img
          src={Element3}
          className="w-full h-full section-banner-element-5 absolute"
          alt=""
        />
        <div className="z-50 flex flex-col items-center justify-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Booking <br /> Conformtion
          </h1>
          <div className="mt-8 bg-[#d5f1f1] px-6 py-2 rounded text-lg">
            <Link to="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span className="text-gray-600">Rooms</span>
          </div>
        </div>
        {/* Booking Contect */}
        <div className="py-[150px] px-[8%] w-full">
          <div className="bg-[#f7fefe] rounded-3xl shadow-md p-10 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            {/* Form section  */}
            <div className="lg:col-span-2">
              <h2 className=" text-2xl font-semibold mb-6">
                Confirm & Paayment
              </h2>
              <form
                action=""
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
              >
                <div>
                  <label
                    htmlFor=""
                    className="block text-sm font-semibold text-gray-600 mb-2"
                  >
                    First name
                  </label>
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full rounded-md bg-[#e8fafa] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor=""
                    className="block text-sm font-semibold text-gray-600 mb-2"
                  >
                    Last name
                  </label>
                  <input
                    type="text"
                    placeholder="last Name"
                    className="w-full rounded-md bg-[#e8fafa] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor=""
                    className="block text-sm font-semibold text-gray-600 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full rounded-md bg-[#e8fafa] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor=""
                    className="block text-sm font-semibold text-gray-600 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full rounded-md bg-[#e8fafa] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#1cb6be] text-white px-6 py-3 rounded-full font-medium mt-4 hover:bg-[#16a3aa] transition duration-300"
                >
                  <i className="ri-bookmark-line mr-2"></i>
                  Conform and Pay
                </button>
              </form>
            </div>
            {/* Booking summruy  */}
            <div className="bg-white p-5 rounded-xl shadow-md">
              <img
                src={room.photos[0]}
                alt={room.title}
                className="rounded-xl mb-4 w-full h-[200px] object-cover"
              />
              <div className="flex justify-between text-sm text-gray-600 mb-2 px-1">
                <div className="flex items-center gap-2">
                  <i className="ri-user-line"></i>Adults : {room.adults}
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-expand-left-right-line"></i>Adults :{" "}
                  {room.size}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mt-3">
                {room.title}
              </h3>

              <div className="mt-4 space-y-3 text-sm text-gray-600 border-t border-gray-200 pt-4">
                <p className="flex justify-between">
                  <span>Check in Date</span> <span>2025-07-03</span>
                </p>
                <p className="flex justify-between">
                  <span>Check Out Date</span> <span>2025-07-04</span>
                </p>
                <p className="flex justify-between">
                  <span>Total Nights:</span> <span>2025-07-03</span>
                </p>
                <p className="flex justify-between font-bold text-lg">
                  <span>Total Cost:</span>{" "}
                  <span className="text-[#1cb6be]">$ {room.price}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[999]">
          <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-lg text-center relative">
            <h2 className="text-3xl font-bold text-[#1cbbe] mb-4">
              Booking Confirmed
            </h2>
            <p className="text-gray-600">
              Thank you for your resvertion <br /> a confirmade Mail has been
              sent to you
            </p>
            <button
              className="mt-6 bg-[#1cb6be] text-white px-6 oy-2 rounded-full"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
            <button
              className="absolute top-3 right-4 text-gray-500 hover:text-black text-2xl"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Checkout;
