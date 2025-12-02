import React from "react";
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

const RoomsDtails = () => {
  const { id } = useParams();
  const room = RoomsData.find((room) => room.id === id);

  if (!room) {
    return <div className="text-center py-20 text-xl">Room not found.</div>;
  }

  return (
    <>
      {/* Banner Section */}
      <div className="section-banner relative flex items-center justify-center text-center h-[90vh] bg-[#f3fdfd] overflow-hidden">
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
            Get Your <br /> Dream Room
          </h1>
          <div className="mt-8 bg-[#d5f1f1] px-6 py-2 rounded text-lg">
            <Link to="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span className="text-gray-600">Rooms</span>
          </div>
        </div>
      </div>

      {/* Room Details Section */}
      <div className="w-full py-20 px-6 lg:px-16 bg-[#f3fdfd]">
        <h2 className="text-4xl md:text-6xl font-bold mb-8">{room.title}</h2>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Side */}
          <div className="w-full lg:w-2/3 space-y-12">
            {/* Swiper Gallery */}
            <Swiper
              spaceBetween={20}
              modules={[Pagination]}
              pagination={{ clickable: true }}
              className="rounded-xl overflow-hidden shadow-lg h-[400px]"
            >
              {room.photos.map((photo, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={photo}
                    alt={`${room.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Key Features */}
            <div>
              <h3 className="text-3xl font-semibold mb-6">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { img: feature1, text: "Air Conditioned" },
                  { img: feature2, text: "Free Wi-Fi" },
                  { img: feature3, text: "Smart TV" },
                  { img: feature4, text: "Pet Friendly" },
                  { img: feature5, text: "Free Lunch" },
                  { img: feature6, text: "Game Room" },
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md"
                  >
                    <img
                      src={feature.img}
                      alt=""
                      className="w-12 h-12 p-2 bg-[#d6f6ff] rounded-md"
                    />
                    <p className="text-gray-700 font-medium">{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-3xl font-semibold mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Experience comfort and luxury in our beautifully designed rooms.
                Each room is equipped with modern amenities to ensure a relaxing
                stay.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Perfect for both leisure and business travelers, our rooms offer
                a serene environment, high-speed internet, and entertainment
                options.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Enjoy breathtaking views, cozy interiors, and exceptional
                service to make your stay memorable.
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-3xl font-semibold mb-6">Amenities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { img: amenit1, title: "Air-Conditioned" },
                  { img: amenit2, title: "Free Wi-Fi" },
                  { img: amenit3, title: "Smart TV" },
                  { img: amenit4, title: "Pet Friendly" },
                ].map((amenity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-lg"
                  >
                    <img
                      src={amenity.img}
                      alt=""
                      className="w-16 h-16 p-2 bg-[#d6f6ff] rounded-md"
                    />
                    <h4 className="text-xl font-semibold">{amenity.title}</h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="text-3xl font-semibold mb-4">Location</h3>
              <div className="w-full h-[450px] rounded-xl overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193571.43809335326!2d-74.11808631336555!3d40.70562579829808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c250b589b0ef2d%3A0xe9b52b8f45b32cb2!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1697031234567!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Room Location"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Side - Price Card */}
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
            <div className="sticky top-32 self-start bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
              <div className="flex flex-col items-center gap-2 border-2 border-yellow-400 rounded-2xl p-6 text-center">
                <h2 className="text-4xl font-bold">
                  <span className="text-sm align-top">$</span>
                  {room.price}
                </h2>
                <p className="text-gray-500 text-sm">per night</p>
                <button className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 rounded-lg">
                  /per night
                </button>
              </div>
              <div className="flex justify-around bg-[#e8faff] py-3 rounded-xl text-[#1d5c63] font-medium text-sm ">
                <div className="flex items-center gap-2">
                  <i className="ri-user-line text-lg"> Adults: {room.adults}</i>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-assspect-ratio-line text-lg">
                    {" "}
                    Adults: {room.size}
                  </i>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  CHECK-IN
                </label>
                <input
                  type="date"
                  className="w-full p-3 bg-[#e8faff] rounded-md outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  CHECK-OUT
                </label>
                <input
                  type="date"
                  className="w-full p-3 bg-[#e8faff] rounded-md outline-none"
                />
              </div>

              <Link to={`/checkout/${room.id}`}>
                <button className="w-full py-3 bg-[#23bcec] hover:bg-[#00aee2] transition text-white text-lg rounded-full items-center justify-center gap-2 mt-4">
                  <i className="ri-bookmark-line"> </i> BOOK NOW
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA  */}
      <div className="cta p-[50px] bg-[#f3fdfd]">
        <div className="py-[100px] rounded-xl bg-white shadow flex items-center justify-center">
          <div className="section-title text-center space-y-4">
            <span className="b-[#D5f1f1] rounded-full px-5 py-2 font-bricolage transition"></span>
            <h1 className="text-4xl font-semibold text-center">
              Do you Have any Qustion? <br /> We are available 24/7
            </h1>
            <div className="flex items-center justify-center pt-[30px] gap-2">
              <button className="w-[170px] h-[50px] bg-[#ecb934] transition hover:bg-[#ffca44] rounded-full text-white ">
                <i className="bi bi-envelope pe-2"></i>Get in touch
              </button>
              <Link to={`/checkout/${room.id}`}>
                <button className="w-[150px] h-[50px]">
                  Book now <i className="ri-arrow-right-line ps-2"></i>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Rocomend  */}

      <div className="w-full py-[100px] px-[8%] lg:px[12%] bg-[#f3fdfd]">
        <div className="section-title text-start space-y-4">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 font-bricolage ">
            Wlcom frind
          </span>
          <h1 className="text-5xl font-semibold">We Recommend</h1>
        </div>
        <div className="mt-5 pt-5">
          <Swiper
            slidesPerView={3.5}
            spaceBetween={30}
            loop={true}
            breakpoints={{
              1399: { slidesPerView: 3.5 },
              1199: { slidesPerView: 2.5 },
              91: { slidesPerView: 1 },
              0: { slidesPerView: 1 },
            }}
            style={{ padding: "20px 0" }}
          >
            {RoomsData.map((room) => (
              <SwiperSlide key={room.id}>
                <div
                  key={room.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden show-rooms"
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
                            alt=""
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                  <div className="bg-[#e8faff] flex gap-4 px-4 py-3 text-sm">
                    <span className="flex items-center gap-1 px-3 ri-user-line">
                      {" "}
                      <i className="bg-white shadow rounded py-1 px-3">
                        Adults : {room.adults}
                      </i>
                    </span>
                    <span className="flex items-center gap-1 px-3">
                      {" "}
                      <i className="bg-white shadow rounded py-1 px-3 ri-aspect-ration-line">
                        Size : {room.size}
                      </i>
                    </span>
                  </div>
                  <Link
                    to={`/rooms/${room.id}`}
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    <div className="px-6 pt-4 pb-4 ">
                      <div className="py-4">
                        <h3 className="text-2xl font-semibold mb-1">
                          {RoomsData.title}
                        </h3>
                        <p className="text-md text-gray-500">
                          {room.description}
                        </p>
                      </div>
                      <div className="border-t mt-4 pt-4 flex justify-between items-center">
                        <p className="text-lg font-bold text-[#000]">
                          ${room.price}
                        </p>
                        <button className="w-12 h-12 bg-[#23bcec] rounded-full flex items-center justify-center text-white text-lg">
                          <i className="ri-bookmark-line"></i>
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default RoomsDtails;
