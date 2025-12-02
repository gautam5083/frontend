import React from "react";
import { Link } from "react-router-dom";

import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

import blog1 from "../../assets/blog-2.jpg";
import blog2 from "../../assets/blog-3.jpg";
import blog3 from "../../assets/blog-4.jpg";
import blog4 from "../../assets/blog-5.jpg";
import blog5 from "../../assets/blog-6.jpg";
import blog6 from "../../assets/blog-12.jpg";

import avatar from "../../assets/review-7.jpg";

const Blogs = () => {
  // Reusable blog data
  const blogPosts = [
    { image: blog1, date: "15.02.2025", title: "The Future of Travel Technology" },
    { image: blog2, date: "20.03.2025", title: "Top 10 Hidden Beaches to Explore" },
    { image: blog3, date: "05.04.2025", title: "Why Sustainable Tourism Matters" },
    { image: blog4, date: "22.04.2025", title: "Luxury vs Budget Travel: Which is Better?" },
    { image: blog5, date: "10.05.2025", title: "Essential Packing Tips for Every Traveler" },
    { image: blog6, date: "05.04.2025", title: "Eco-Friendly Travel: A Guide for 2025" },
  ];

  const latestPosts = [
    { image: blog3, date: "18.10.2025", title: "Why Your Next Amazing Adventure Should Be on the Beach" },
    { image: blog4, date: "18.10.2025", title: "A Comprehensive Comparison of Top Travel Insurance Providers" },
    { image: blog5, date: "18.10.2025", title: "How to Plan a Stress-Free Family Vacation" },
    { image: blog6, date: "18.10.2025", title: "Solo Travel Tips for First-Timers" },
    { image: blog1, date: "18.10.2025", title: "The Rise of Digital Nomadism in 2025" },
  ];

  return (
    <>
      {/* Hero Banner */}
      <div className="section-banner relative flex items-center justify-center text-center h-[90vh]">
        <img src={sectionElement} className="w-full h-full section-banner-element-1 absolute" alt="" />
        <img src={sectionElement} className="w-full h-full section-banner-element-2 absolute" alt="" />
        <img src={Element1} className="w-full h-full section-banner-element-3 absolute" alt="" />
        <img src={Element2} className="w-full h-full section-banner-element-4 absolute" alt="" />
        <img src={Element3} className="w-full h-full section-banner-element-5 absolute" alt="" />
        <div className="section-banner-content flex flex-col items-center justify-center text-center z-[55]">
          <h1 className="text-4xl md:text-7xl font-semibold">Our Blogs</h1>
          <div className="mt-6 md:mt-10 bg-[#d5f1f1] w-[250px] p-2 text-base md:text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;
            <span className="text-gray-500">Blog</span>
          </div>
        </div>
      </div>

      {/* Popular Publications */}
      <section className="bg-[#f9fefe] py-16 w-full">
        <div className="w-full lg:w-[95%] mx-auto py-16 px-6 md:px-14 bg-white rounded-[20px] shadow-xl relative z-[10]">
          <div className="text-center mb-12">
            <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
              Blog
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold mt-3 text-[#1d2b3a]">
              Popular Publications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-80 object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-[#f4fcfc]">
                  <div className="flex items-center text-sm text-gray-500 gap-2 mb-4">
                    <img src={avatar} className="w-7 h-7 rounded-full object-cover" alt="Author" />
                    <span className="font-medium text-gray-700">Paul T.</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span className="flex items-center gap-1">
                      <i className="ri-calendar-line text-base"></i>
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg md:text-xl text-[#1d2b3a] mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6">
                    Discover insights, tips, and inspiration for your next journey.
                  </p>
                  <a
                    href="#"
                    className="text-sm font-semibold text-[#1d2b3a] inline-flex items-center group"
                  >
                    <span className="border-b border-dotted border-[#1d2b3a]">READ MORE</span>
                    <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <p className="text-[#2a4b5e] text-base max-w-3xl">
              Stay updated with the latest travel trends, expert advice, and destination guides.
            </p>
            <button className="bg-[#ecb934] hover:bg-[#d9a72a] text-white font-semibold px-8 py-3 rounded-full transition duration-300 whitespace-nowrap">
              VIEW ALL
            </button>
          </div>
        </div>
      </section>

      {/* Latest Blog Publications */}
      <section className="w-full lg:px-[12%] px-6 py-20 flex flex-col items-center justify-center gap-10 relative bg-transparent">
        <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
          Our Blog
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#1d2b3a] text-center">
          Latest Blog Publications
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {latestPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5 bg-[#f2fbfb]">
                <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                  <img src={avatar} alt="Author" className="w-6 h-6 rounded-full object-cover" />
                  <span>Sarah W.</span>
                  <span className="w-1 h-1 bg-gray-400 rounded-full" />
                  <span>{post.date}</span>
                </div>
                <h3 className="font-semibold text-lg text-[#1d2b3a] mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Practical tips and real-world advice for modern travelers.
                </p>
                <a
                  href="#"
                  className="text-sm font-semibold text-[#1d2b3a] inline-flex items-center group"
                >
                  READ MORE{" "}
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-[#2a4b5e] max-w-3xl px-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium, ab beatae vitae dicta sunt.
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#f9fefe] py-20 w-full">
        <div className="w-full lg:w-[95%] mx-auto px-6 md:px-14 bg-white rounded-[20px] shadow-xl relative z-[10] text-center py-16">
          <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-500">
            Newsletter
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1d2b3a] mt-3">
            Subscribe to Our Newsletter
          </h2>
          <form className="max-w-xl mx-auto flex mt-6">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="flex-grow px-6 py-4 bg-[#ecfafb] text-[#1d2b3a] outline-none rounded-l-full placeholder:text-[#1d2b3a]/70"
              required
            />
            <button
              type="submit"
              className="bg-[#f2c94c] hover:bg-[#e6b326] text-white h-[56px] w-[56px] rounded-r-full flex items-center justify-center text-xl transition-transform hover:scale-105"
              aria-label="Subscribe"
            >
              <i className="ri-arrow-right-line"></i>
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Blogs;