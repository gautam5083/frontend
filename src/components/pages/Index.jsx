import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Assets
import service1 from "../../assets/services-1.jpg";
import service2 from "../../assets/services-2.jpg";
import service3 from "../../assets/services-3.jpg";
import service4 from "../../assets/services-4.jpg";

import feature1 from "../../assets/feature-icon-1.svg";
import feature2 from "../../assets/feature-icon-2.svg";
import feature3 from "../../assets/feature-icon-3.svg";
import feature4 from "../../assets/feature-icon-4.svg";
import feature5 from "../../assets/feature-icon-5.svg";
import feature6 from "../../assets/feature-icon-6.svg";

import element1 from "../../assets/element-1.png";
import element2 from "../../assets/element-2.png";
import element3 from "../../assets/element-3.png";

import RoomsData from "../../Rooms.json";
import heroImg from "../../assets/about.png";

import avatar1 from "../../assets/review-1.jpg";
import avatar2 from "../../assets/review-2.jpg";
import avatar3 from "../../assets/review-3.jpg";
import avatar4 from "../../assets/review-4.jpg";
import avatar5 from "../../assets/review-5.jpg";
import avatar6 from "../../assets/review-6.jpg";
import avatar7 from "../../assets/review-7.jpg";

import blog1 from "../../assets/blog-2.jpg";
import blog2 from "../../assets/blog-3.jpg";
import blog3 from "../../assets/blog-4.jpg";

const Index = () => {
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("All");

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const tabs = ["All", "Economy", "Standard", "Luxury"];
  const filteredRooms = activeTab === "All" ? RoomsData : RoomsData.filter((room) => room.type === activeTab);

  const avatars = [avatar1, avatar2, avatar3, avatar4, avatar5, avatar6, avatar7];

  const testimonials = [
    {
      name: "Sarah Newman",
      company: "Envato Market",
      message:
        "An unforgettable stay at Aquarelle! The beachfront location provided breathtaking views, and the hotel's blend of luxury and a relaxed atmosphere was perfect. The attentive staff and excellent amenities made my experience truly exceptional.",
    },
    {
      name: "Michael Torres",
      company: "TravelEdge Agency",
      message:
        "Aquarelle exceeded every expectation. From the warm welcome to the ocean-view balcony at sunset, every detail was thoughtfully curated. I’ll be recommending this gem to all my clients!",
    },
    {
      name: "Priya Mehta",
      company: "Wanderlust Magazine",
      message:
        "As a travel writer, I’ve stayed in many resorts — but Aquarelle stands out for its authentic charm and thoughtful touches. Locally sourced breakfasts and personalized service made us feel like honored guests.",
    },
    {
      name: "David Chen",
      company: "TechNova Solutions",
      message:
        "I booked Aquarelle for a post-conference retreat, and it was the ideal reset. Quiet grounds, fast Wi-Fi, and cozy lounges made it perfect for business travelers needing downtime without sacrificing comfort.",
    },
    {
      name: "Elena Rodriguez",
      company: "SunnySide Events",
      message:
        "We hosted a corporate retreat here, and the team handled everything flawlessly. Private meeting spaces, flexible catering, and a beachside yoga session left our clients inspired.",
    },
    {
      name: "James Whitmore",
      company: "Coastal Living Blog",
      message:
        "Aquarelle isn’t just a hotel — it’s an experience. From aromatic linens to hand-picked local wines, it creates a sense of place you rarely find. Paradise tailored just for you.",
    },
    {
      name: "Lena Dubois",
      company: "Global Escapes",
      message:
        "The perfect balance of serenity and sophistication. Whether sipping coffee as waves crash or stargazing from your terrace, every moment feels intentional and peaceful.",
    },
  ];

  const features = [
    {
      icon: feature1,
      title: "Beachfront Location",
      desc: "Situated right on the beach, offering stunning ocean views and immediate access to sandy shores.",
    },
    {
      icon: feature2,
      title: "Infinity Pool",
      desc: "Unwind in our ocean-view infinity pool that blends seamlessly with the horizon.",
    },
    {
      icon: feature3,
      title: "Luxury Spa",
      desc: "Rejuvenate with holistic treatments using locally inspired therapies and organic products.",
    },
    {
      icon: feature4,
      title: "Gourmet Dining",
      desc: "Savor fresh, locally sourced cuisine crafted by award-winning chefs in a serene setting.",
    },
    {
      icon: feature5,
      title: "Eco-Conscious",
      desc: "Committed to sustainability through solar energy, zero-waste practices, and reef-safe policies.",
    },
    {
      icon: feature6,
      title: "24/7 Concierge",
      desc: "Personalized service around the clock to ensure every need is met with care.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="hero w-full lg:px-[12%] px-[8%] py-[150px] flex items-center justify-center relative">
        <div className="hero-content w-full flex flex-col gap-4 z-10">
          <span className="text-[#204f5e] bg-[#d5f1f1] w-fit py-1 px-3 rounded-full text-sm lg:text-base">
            Welcome Friend
          </span>
          <h1 className="text-3xl sm:text-5xl xl:text-7xl font-semibold mb-5">
            Wandering the world <br />
            is living a story untold
          </h1>
          <form className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-lg shadow-sm ">
            <div className="relative w-full sm:w-auto">
              <label className="block text-sm font-medium text-[#204f5e] tracking-widest uppercase mb-2">
                Check In
              </label>
              <DatePicker
                selected={checkInDate}
                onChange={(date) => setCheckInDate(date)}
                placeholderText="Select check-in date"
                className="w-full sm:w-[250px] xl:w-[300px] p-3 h-[60px] bg-[#eafbfb] rounded border border-[#d5f1f1] outline-none"
                dateFormat="dd/MM/yyyy"
              />
              <i className="ri-calendar-line absolute right-3 top-10 text-[#204f5e]"></i>
            </div>
            <div className="relative w-full sm:w-auto">
              <label className="block text-sm font-medium text-[#204f5e] tracking-widest uppercase mb-2">
                Check Out
              </label>
              <DatePicker
                selected={checkOutDate}
                onChange={(date) => setCheckOutDate(date)}
                placeholderText="Select check-out date"
                className="w-full sm:w-[250px] xl:w-[300px] p-3 h-[60px] bg-[#eafbfb] rounded border border-[#d5f1f1] outline-none"
                dateFormat="dd/MM/yyyy"
              />
              <i className="ri-calendar-line absolute right-3 top-10 text-[#204f5e]"></i>
            </div>
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-medium text-[#204f5e] tracking-widest uppercase mb-2">
                Adults
              </label>
              <input
                type="number"
                min="1"
                defaultValue="2"
                className="w-full sm:w-[250px] xl:w-[300px] p-3 h-[60px] bg-[#eafbfb] rounded border border-[#d5f1f1] outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#ecb934] hover:bg-[#d6a523] text-white py-3 px-6 rounded-full text-lg font-semibold transition mt-6 sm:mt-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Services */}
      <div className="service w-full lg:px-[12%] px-[8%] py-[100px] flex flex-col items-center gap-16">
        <div className="section-title text-center space-y-2">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold">Discover the Touch of Nature</h2>
        </div>
        <div className="service-wrapper grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
          {[service1, service2, service3, service4].map((img, idx) => (
            <div key={idx} className="service-item relative rounded-lg overflow-hidden">
              <img src={img} alt={`Service ${idx + 1}`} className="w-full h-[250px] object-cover" />
              <span className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-center rounded-full py-1 px-4 text-sm font-medium text-[#204f5e] tracking-widest uppercase whitespace-nowrap">
                {["Beach Restaurant", "Swimming Pools", "Surfing", "Spa & Wellness"][idx]}
              </span>
            </div>
          ))}
        </div>
        <div className="service-bottom mt-12 w-full flex flex-col lg:flex-row justify-between items-center gap-6 text-center lg:text-left">
          <p className="lg:w-1/2 text-gray-600">
            At Aquarelle, we blend natural beauty with thoughtful service to create moments that linger long after your stay.
          </p>
          <button className="w-[200px] h-[60px] bg-[#ecb934] hover:bg-[#ffca44] rounded-full text-white uppercase font-semibold tracking-wide transition">
            Read More
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="features bg-[#f3fdfd] w-full lg:px-[12%] px-[8%] py-[100px] relative overflow-hidden">
        <div className="section-title text-center mb-16">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mt-2">
            Features That Make Your Vacation Unforgettable
          </h2>
        </div>
        <div className="features-wrapper grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="features-item bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="bg-[#eafbfb] w-20 h-20 rounded-lg flex items-center justify-center mb-6">
                <img src={feature.icon} alt={feature.title} className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Rooms */}
      <div className="py-16 lg:px-[12%] px-[8%]">
        <div className="section-title text-center mb-12">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
            Rooms
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2">Our Best Rooms</h2>
        </div>
        <div className="flex justify-center mb-8">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  activeTab === tab
                    ? "bg-[#ecb934] text-white"
                    : "bg-[#f0f9f9] text-[#204f5e]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <div className="relative">
                <Swiper
                  modules={[Pagination]}
                  pagination={{ clickable: true }}
                  className="w-full h-[280px]"
                >
                  {room.photos.map((photo, idx) => (
                    <SwiperSlide key={idx}>
                      <img src={photo} alt={`Room ${room.title}`} className="w-full h-[280px] object-cover" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="bg-[#e8faff] flex gap-2 px-4 py-2 text-sm">
                <span className="bg-white shadow rounded px-3 py-1 flex items-center">
                  <i className="ri-user-line mr-1"></i> Adults: {room.adults}
                </span>
                <span className="bg-white shadow rounded px-3 py-1 flex items-center">
                  <i className="ri-ruler-line mr-1"></i> {room.size}
                </span>
              </div>
              <Link to={`/rooms/${room.id}`}>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{room.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{room.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <p className="text-lg font-bold text-[#1d2b3a]">${room.price} <span className="text-gray-500 text-sm">/night</span></p>
                    <button className="w-10 h-10 bg-[#23bcec] rounded-full flex items-center justify-center text-white">
                      <i className="ri-bookmark-line"></i>
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* About Section 1 */}
      <div className="about-1 bg-[#f3fdfd] lg:px-[12%] px-[8%] py-[100px] flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
        <div className="lg:w-1/2">
          <div className="space-y-2 mb-8">
            <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
              About Us
            </span>
            <h2 className="text-3xl md:text-5xl font-semibold">
              Why Over a Million Guests Choose Us
            </h2>
          </div>
          <ul className="space-y-6">
            {[
              { num: "01", title: "Ocean Oasis", desc: "Wake up to waves and sea breezes in our beachfront sanctuary." },
              { num: "02", title: "Sustainable Luxury", desc: "Eco-friendly design meets uncompromising comfort." },
              { num: "03", title: "Sunset Bliss", desc: "Unforgettable evenings with panoramic coastal views." },
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <span className="text-2xl font-bold text-[#ecb934] min-w-[40px]">{item.num}</span>
                <div>
                  <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="grid grid-cols-2 gap-4">
            <img src={service1} alt="Beach view" className="rounded-lg w-full h-auto" />
            <img src={service2} alt="Pool" className="rounded-lg w-full h-auto mt-4" />
            <img src={service3} alt="Spa" className="rounded-lg w-full h-auto" />
            <img src={service4} alt="Dining" className="rounded-lg w-full h-auto mt-4" />
          </div>
        </div>
      </div>

      {/* About Section 2 */}
      <div className="about-2 bg-[#f3fdfd] lg:px-[12%] px-[8%] py-[100px]">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img src={heroImg} alt="Hotel exterior" className="w-full h-auto object-contain" />
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <span className="inline-block bg-[#e6f2f2] text-xs font-medium text-gray-600 px-4 py-1 rounded-full mb-4 tracking-wide">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#1d2b3a] mb-4">
              Our Goal and Philosophy
            </h2>
            <p className="text-gray-600 mb-4">
              We believe travel should enrich the soul. That’s why we craft experiences that connect guests with nature, culture, and inner peace.
            </p>
            <p className="text-gray-600 mb-8">
              From sustainable architecture to community partnerships, every detail reflects our commitment to mindful hospitality.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button className="bg-[#ecb934] hover:bg-[#d6a523] text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition">
                Get In Touch
              </button>
              <button className="text-[#1d2b3a] font-semibold flex items-center gap-2 hover:underline">
                Book Now <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-[#f9fefe] py-16">
        <div className="w-full lg:w-[95%] mx-auto bg-[#eafbfb] rounded-[20px] p-8 relative z-10">
          <div className="text-center mb-12">
            <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
              Reviews
            </span>
            <h2 className="text-3xl md:text-5xl font-semibold mt-2">
              Customer Voices: Hear What They Say!
            </h2>
            <div className="flex justify-center space-x-3 mt-6">
              {avatars.map((avatar, index) => (
                <img
                  key={index}
                  src={avatar}
                  alt={`Reviewer ${index + 1}`}
                  className={`cursor-pointer rounded-full object-cover transition-all ${
                    activeIndex === index ? "w-14 h-14 ring-2 ring-[#ecb934]" : "w-10 h-10 opacity-70"
                  }`}
                  onClick={() => swiperRef.current?.slideToLoop(index)}
                />
              ))}
            </div>
          </div>
          <div className="max-w-4xl mx-auto relative">
            <Swiper
              modules={[Navigation]}
              slidesPerView={1}
              loop={true}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              navigation={{
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <div className="text-center px-6">
                    <div className="text-[#ecb934] text-5xl mb-6">“</div>
                    <p className="text-gray-600 italic text-lg max-w-2xl mx-auto">
                      {testimonial.message}
                    </p>
                    <div className="mt-6">
                      <h4 className="font-bold text-xl text-[#1d2b3a]">{testimonial.name}</h4>
                      <span className="text-sm uppercase tracking-wide text-gray-500">
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <button className="custom-prev absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10">
              <i className="ri-arrow-left-s-line text-2xl text-[#204f5e]"></i>
            </button>
            <button className="custom-next absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10">
              <i className="ri-arrow-right-s-line text-2xl text-[#204f5e]"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Blog */}
      <div className="bg-[#f3fdfd] lg:px-[12%] px-[8%] py-[100px]">
        <div className="text-center mb-16">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
            Our Blogs
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2">
            Latest Stories from Aquarelle
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[blog1, blog2, blog3].map((img, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition group overflow-hidden"
            >
              <img
                src={img}
                alt={`Blog ${idx + 1}`}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                  <span>Paul T.</span>
                  <span>•</span>
                  <span>24.09.2025</span>
                </div>
                <h3 className="font-semibold text-lg text-[#1d2b3a] mb-3">
                  Why Your Next Amazing Adventure Should Be on the Beach
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Discover how coastal getaways can reset your mind, body, and spirit.
                </p>
                <a href="#" className="text-sm font-semibold text-[#1d2b3a] inline-flex items-center group">
                  Read More
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Index;