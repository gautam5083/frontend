import React, { useState } from "react";
import { Link } from "react-router-dom";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// Assets
import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

// Data
import RoomsData from "../../Rooms.json";

const Rooms = () => {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Economy", "Standard", "Luxury"];

  const filteredRooms =
    activeTab === "All"
      ? RoomsData
      : RoomsData.filter((room) => room.type === activeTab);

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
        <div className="section-banner-content flex flex-col items-center justify-center text-center z-[55] px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight">
            Choose the room <br /> of your dreams
          </h1>
          <div className="mt-6 md:mt-10 bg-[#d5f1f1] w-[220px] md:w-[250px] p-2 text-base md:text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;
            <span className="text-gray-500">Rooms</span>
          </div>
        </div>
      </div>

      <div className="section-wrapper">
        {/* Search & Tabs */}
        <div className="w-full lg:px-[12%] px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                Search Results
                <span className="bg-[#ecb934] text-white text-lg md:text-xl px-4 py-2 rounded-md">
                  {filteredRooms.length}
                </span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    activeTab === tab
                      ? "bg-[#23bcec] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="w-full lg:px-[12%] px-6 pb-20">
          {filteredRooms.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              No rooms available in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform hover:scale-[1.02] duration-300"
                >
                  <div className="relative">
                    <Swiper
                      modules={[Pagination]}
                      pagination={{ clickable: true }}
                      className="w-full h-[280px] custom-swiper"
                    >
                      {room.photos.map((photo, index) => (
                        <SwiperSlide key={index}>
                          <img
                            src={photo}
                            className="w-full h-[280px] object-cover"
                            alt={`Room ${room.title} - view ${index + 1}`}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>

                  <div className="bg-[#e8faff] flex flex-wrap gap-2 p-3 text-sm">
                    <span className="flex items-center bg-white shadow rounded px-3 py-1">
                      <i className="ri-user-line mr-2 text-[#23bcec]"></i>
                      Adults: {room.adults}
                    </span>
                    <span className="flex items-center bg-white shadow rounded px-3 py-1">
                      <i className="ri-ruler-line mr-2 text-[#23bcec]"></i>
                      Size: {room.size}
                    </span>
                  </div>

                  <Link
                    to={`/rooms/${room.id}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="block"
                  >
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{room.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {room.description}
                      </p>
                      <div className="border-t pt-4 flex justify-between items-center">
                        <p className="text-lg font-bold text-[#000]">
                          ${room.price}
                          <span className="text-sm font-normal text-gray-500"> / night</span>
                        </p>
                        <button
                          aria-label="Save room"
                          className="w-10 h-10 bg-[#23bcec] rounded-full flex items-center justify-center text-white"
                        >
                          <i className="ri-bookmark-line"></i>
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Optional: Demo iframe (e.g., virtual tour) */}
        <div className="w-full lg:px-[12%] px-6 pb-20 text-center">
          <h3 className="text-2xl font-semibold mb-6">Take a Virtual Tour</h3>
          <div className="rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto">
            <iframe
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434508641!2d144.95592531531174!3d-37.81720997975195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f0dfb1d7%3A0x2bb0b5d5dc0f90c0!2sFederation%20Square!5e0!3m2!1sen!2sin!4v1634994567890!5m2!1sen!2sin"
               width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Virtual Room Tour"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default Rooms;