import React from 'react';
import CountUp from 'react-countup';
import { Link } from 'react-router-dom';

import heroImg from '../../assets/about-2.png';
import authorImg from '../../assets/signature.png';
import sighatureImg from '../../assets/signature.png';
import sectionElement from '../../assets/section-element.png';
import Element1 from '../../assets/element-1.png';
import Element2 from '../../assets/element-2.png';
import Element3 from '../../assets/element-3.png';

const About = () => {
  return (
    <>
      <div className="section-banner relative flex items-center justify-center text-center h-[90vh]">
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-1 absolute"
          alt="Decorative banner element"
        />
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-2 absolute"
          alt="Decorative banner element"
        />
        <img
          src={Element1}
          className="w-full h-full section-banner-element-3 absolute"
          alt="Decorative banner element"
        />
        <img
          src={Element2}
          className="w-full h-full section-banner-element-4 absolute"
          alt="Decorative banner element"
        />
        <img
          src={Element3}
          className="w-full h-full section-banner-element-5 absolute"
          alt="Decorative banner element"
        />
        <div className="section-banner-content flex items-center flex-col text-center z-[55]">
          <h1 className="text-7xl font-semibold">
            We are the largest <br /> central hotel
          </h1>
          <div className="mt-10 bg-[#d5f1f1] w-[250px] p-2 text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;
            <span className="text-gray-500">About</span>
          </div>
        </div>
      </div>

      <div className="bg-[#f9fefe] py-[80px] px-[5%] w-full pb-0">
        <div className="w-full p-[40px] lg:p-[100px] bg-white rounded-[20px] shadow-2xl relative z-[10]">
          <div className="mx-auto">
            <div className="mb-12">
              <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold mt-4 text-[#1d2b3a]">
                Our Story
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-[#1d2b3a] leading-relaxed text-[15px]">
              <div>
                <p className="mb-5 text-gray-700">
                  Welcome to our hotel, where your dream vacation becomes a reality. We are dedicated to providing a luxurious and relaxing experience, offering world-class amenities and exceptional service. Our mission is to ensure every guest feels at home while enjoying the beauty of our stunning location.
                </p>
                <p className="mb-5 text-gray-700">
                  Established with a vision to create a unique sanctuary for travelers, our hotel combines modern comfort with natural elegance. We take pride in our commitment to sustainable practices and local community engagement, making your stay not only memorable but also meaningful.
                </p>
                <p className="mb-5 text-gray-700">
                  From our beautifully designed rooms to our exquisite dining options, every detail is crafted to provide you with an unforgettable experience. Whether you seek adventure or tranquility, our team is here to cater to your every need.
                </p>
              </div>

              <div>
                <p className="mb-5 text-gray-700">
                  We believe that great hospitality starts with genuine care. Our staff is trained to anticipate your needs and provide personalized attention, ensuring a seamless and enjoyable stay. We are constantly innovating to enhance our services and exceed your expectations.
                </p>
                <p className="mb-5 text-gray-700">
                  Our commitment to excellence has earned us a reputation as a leading destination for travelers seeking a perfect blend of luxury and natural charm.
                </p>
                <p className="mb-8 text-gray-700">
                  Thank you for choosing us. We look forward to welcoming you and creating cherished memories together.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8">
                  <div className="flex items-center gap-4">
                    <img
                      src={authorImg}
                      alt="Emma Millar"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-[#1d2b3a]">
                        Emma Miller
                      </h4>
                      <span className="text-sm text-gray-500">
                        Hotel Administrator
                      </span>
                    </div>
                  </div>
                  <img
                    src={sighatureImg}
                    className="w-32 object-contain"
                    alt="Emma Miller's signature"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f3fdfd] w-full px-[8%] lg:px-[12%] py-[100px] overflow-hidden pb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center lg:justify-start relative">
            <img
              src={heroImg}
              className="w-full max-w-md object-contain"
              alt="A person relaxing on the beach"
            />
          </div>
          <div className="text-[#1d2b3a] text-center lg:text-left">
            <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600 inline-block mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              Discover the <span className="text-[#1d2b3a]">Touch of Nature</span>
            </h2>
            <p className="text-gray-600 text-[15px] mb-4">
              Our hotel offers a unique blend of modern luxury and natural beauty, ensuring a truly immersive and relaxing experience for all our guests.
            </p>
            <p className="text-gray-600 text-[15px] mb-8">
              We are committed to providing an exceptional stay, with personalized services and top-tier amenities that cater to your every need.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <button className="bg-[#ecb934] hover:bg-[#d6a523] text-white font-semibold px-6 py-3 rounded-full transition flex items-center gap-2">
                <i className="ri-mail-line"></i>READ MORE
              </button>
              <a href="#" className="font-semibold text-[#1d2b3a] inline-flex items-center group">
                BOOK NOW
                <span className="ml-1 group-hover:translate-x-1 transition-transform">+</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f9fefe] py-[50px] w-full pt-0">
        <div className="w-full lg:w-[95%] mx-auto py-16 px-6 bg-white rounded-[20px] shadow-2xl relative z-[10]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-center">
            {/* Card 1 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2">
                <CountUp end={1244} duration={2.5}>
                  {({ countUpRef }) => (
                    <div>
                      <span ref={countUpRef} />
                      <span className="text-[#ecb934]">+</span>
                    </div>
                  )}
                </CountUp>
              </h3>
              <p className="uppercase text-sm tracking-widest text-gray-600">Visitors Monthly</p>
            </div>
            {/* Card 2 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2">
                <CountUp end={24} duration={2.5}>
                  {({ countUpRef }) => (
                    <div>
                      <span ref={countUpRef} />
                      <span className="text-[#ecb934]">+</span>
                    </div>
                  )}
                </CountUp>
              </h3>
              <p className="uppercase text-sm tracking-widest text-gray-600">Awards Won</p>
            </div>
            {/* Card 3 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2">
                <CountUp end={44} duration={2.5}>
                  {({ countUpRef }) => (
                    <div>
                      <span ref={countUpRef} />
                      <span className="text-[#ecb934]">+</span>
                    </div>
                  )}
                </CountUp>
              </h3>
              <p className="uppercase text-sm tracking-widest text-gray-600">Team Members</p>
            </div>
            {/* Card 4 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2">
                <CountUp end={12} duration={2.5}>
                  {({ countUpRef }) => (
                    <div>
                      <span ref={countUpRef} />
                      <span className="text-[#ecb934]">+</span>
                    </div>
                  )}
                </CountUp>
              </h3>
              <p className="uppercase text-sm tracking-widest text-gray-600">Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;