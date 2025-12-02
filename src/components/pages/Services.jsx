import React from 'react';
import CountUp from 'react-countup';
import { Link } from 'react-router-dom';

import heroImg from '../../assets/about-2.png';
import sectionElement from '../../assets/section-element.png';
import Element1 from '../../assets/element-1.png';
import Element2 from '../../assets/element-2.png';
import Element3 from '../../assets/element-3.png';

import feature1 from '../../assets/feature-icon-1.svg';
import feature2 from '../../assets/feature-icon-2.svg';
import feature3 from '../../assets/feature-icon-3.svg';
import feature4 from '../../assets/feature-icon-4.svg';
import feature5 from '../../assets/feature-icon-5.svg';
import feature6 from '../../assets/feature-icon-6.svg';

import service1 from '../../assets/services-1.jpg';
import service2 from '../../assets/services-2.jpg';
import service3 from '../../assets/services-3.jpg';
import service4 from '../../assets/services-4.jpg';

const Services = () => {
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
          <h1 className="text-7xl font-semibold">Our Services</h1>
          <div className="mt-10 bg-[#d5f1f1] w-[250px] p-2 text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;
            <span className="text-gray-500">Services</span>
          </div>
        </div>
      </div>

      <div className="service w-full lg:px-[12%] px-[8%] py-[150px] flex flex-col items-center justify-center gap-20">
        <div className="section-title text-center w-full space-y-4">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
            Service
          </span>
          <h1 className="text-5xl font-semibold">Discover the touch of nature</h1>
        </div>
        <div className="service-wrapper grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-10 w-full">
          <div className="service-item relative rounded-lg">
            <img
              src={service1}
              alt="Beach restaurant service"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Beach restaurant
            </span>
          </div>
          <div className="service-item relative rounded-lg">
            <img
              src={service2}
              alt="Swimming pools service"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Swimming pools
            </span>
          </div>
          <div className="service-item relative rounded-lg">
            <img
              src={service3}
              alt="Surfing service"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Surfing
            </span>
          </div>
          <div className="service-item relative rounded-lg">
            <img
              src={service4}
              alt="Family rooms service"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Family rooms
            </span>
          </div>
        </div>
        <div className="service-bottom mt-20 w-full flex lg:flex-row flex-col justify-between lg:text-left text-center items-center gap-5">
          <p className="lg:w-1/2">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum, quia.
          </p>
          <button className="w-[200px] tracking-[2px] h-[60px] bg-[#ecb934] transition hover:bg-[#ffca44] rounded-full text-white uppercase">
            Read more
          </button>
        </div>
      </div>

      <div className="features bg-[#f3fdfd] w-full lg:px-[12%] px-[8%] py-[150px] flex flex-col items-center justify-center gap-20 z-[999] relative overflow-hidden">
        <div className="section-title text-center w-full space-y-4">
          <span className="bg-[#d5f1f1] rounded-full px-5 py-2 tracking-wider text-sm uppercase">
            Service
          </span>
          <h1 className="text-5xl font-semibold">
            Features that will make your vacation unforgettable
          </h1>
        </div>
        <div className="featues-wrapper grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 z-[9]">
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: '0 4px 20px rgba(32,79,94,.05)' }}
          >
            <img
              src={feature1}
              alt="Beachfront location icon"
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] p-5 rounded-lg"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Beachfront Location
            </h3>
            <p className="font-light">
              Our hotel is situated right on the beach, offering stunning ocean views and immediate access to the sandy shores.
            </p>
          </div>
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: '0 4px 20px rgba(32,79,94,.05)' }}
          >
            <img
              src={feature2}
              alt="Luxury amenities icon"
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] p-5 rounded-lg"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Luxury Amenities
            </h3>
            <p className="font-light">
              Enjoy our top-tier facilities, including a state-of-the-art spa, a large swimming pool, and fine dining options.
            </p>
          </div>
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: '0 4px 20px rgba(32,79,94,.05)' }}
          >
            <img
              src={feature3}
              alt="Surfing lessons icon"
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] p-5 rounded-lg"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Surfing Lessons
            </h3>
            <p className="font-light">
              Whether you're a beginner or an expert, our certified instructors are ready to help you catch the perfect wave.
            </p>
          </div>
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: '0 4px 20px rgba(32,79,94,.05)' }}
          >
            <img
              src={feature4}
              alt="Kids club icon"
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] p-5 rounded-lg"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Kids Club
            </h3>
            <p className="font-light">
              Our dedicated kids club offers a fun and safe environment with supervised activities to keep your children entertained.
            </p>
          </div>
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: '0 4px 20px rgba(32,79,94,.05)' }}
          >
            <img
              src={feature5}
              alt="Live music icon"
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] p-5 rounded-lg"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Live Music
            </h3>
            <p className="font-light">
              Relax and unwind with live music every evening at our beachfront bar, creating the perfect ambiance for your stay.
            </p>
          </div>
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: '0 4px 20px rgba(32,79,94,.05)' }}
          >
            <img
              src={feature6}
              alt="Excursions icon"
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] p-5 rounded-lg"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Exciting Excursions
            </h3>
            <p className="font-light">
              Explore the local area with our guided tours and excursions, including island hopping and hiking trails.
            </p>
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
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, accusantium?
            </p>
            <p className="text-gray-600 text-[15px] mb-8">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perferendis earum velit eos optio nesciunt harum nostrum numquam labore laudantium quae quasi illo, magni sunt ipsa eligendi. Illo, hic culpa. Iure dolorem cumque harum porro veritatis iste, nisi consequatur culpa eos.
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

export default Services;