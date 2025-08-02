import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

import heroImage from '../assets/images/hero-carpet.webp';
import heroImagej from '../assets/images/hero-carpet.jpg';
import bgImage from '../assets/images/booking-bg.webp';
import s1 from '../assets/images/residential.webp';
import s2 from '../assets/images/commercial.webp';
import s3 from '../assets/images/stain-removal.webp';
import s4 from '../assets/images/waterExtraction.webp';

const services = [
  {
    title: 'Residential Cleaning',
    desc: 'Deep cleaning for homes and apartments using eco-friendly solutions.',
    img: s1,
  },
  {
    title: 'Commercial Cleaning',
    desc: 'Reliable cleaning for offices, hotels, and commercial spaces.',
    img: s2,
  },
  {
    title: 'Stain & Odor Removal',
    desc: 'Specialized treatment for tough stains and odors in carpets.',
    img: s3,
  },
  {
    title: 'Emergency Water Extraction',
    desc: 'Fast extraction of water from soaked carpets due to floods or leaks.',
    img: s4,
  },
];



const Home = () => {

     // Check if the user prefers reduced motion.
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia 
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
  : false;

useEffect(() => {
  // If you have other side effects, you can manage them here.
  const timeout = setTimeout(() => {
    // You may set some state here if needed.
  }, 800);
  return () => clearTimeout(timeout);
}, []);

  return (
    <div className="bg-gray-100 text-gray-800">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Elite Steamers | Carpet Cleaning London & Nearby</title>
        <meta
          name="description"
          content="Elite Steamers provides expert carpet cleaning in London, Colchester, Chelmsford, Southampton & Portsmouth."
        />
        <meta
          name="keywords"
          content="Carpet Cleaning London, Steam Cleaning, Eco Carpet Cleaning, Elite Steamers"
        />
        <meta name="author" content="Elite Steamers" />
        <meta property="og:title" content="Elite Steamers | Carpet Cleaning Pros" />
        <meta
          property="og:description"
          content="Professional carpet cleaning services using eco-friendly steam cleaning. Serving London & nearby cities."
        />
        <meta property="og:image" content="https://www.elitesteamers.co.uk/images/hero-carpet.jpg" />
        <meta property="og:url" content="https://www.elitesteamers.co.uk/" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.elitesteamers.co.uk/" />
        <link rel="preload" as="image" href={heroImage} type="image/webp" />
      </Helmet>

      <h1 className="sr-only">Elite Steamers – Carpet Cleaning in London</h1>

      {/* Hero Section */}
      <section className="relative text-white text-center">
        <img
          src={heroImagej}
          alt="Clean carpet after Elite Steamers service"
          className="w-full h-[600px] object-cover shadow-lg"
          width={1920}
          height={600}
          loading="lazy"
          fetchpriority="high"
          decoding="async"     // ✅ Helps browser optimize decoding
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 px-4">
          <motion.p
            initial={prefersReducedMotion ? false : { x: '60%', opacity: 0 }}
            animate={prefersReducedMotion ? false : { x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-2xl md:text-5xl mb-6 font-bold text-white will-change-transform"
          >
            <span>Expert Carpet Cleaning in</span>
            <br />
            <span>London & Surrounding Areas</span>
          </motion.p>
          <Link to="/booking" prefetch="true">
            <button className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-full hover:translate-y-[-2px] hover:bg-blue-700 hover:shadow-xl transition duration-300">
              Book a Cleaning
            </button>
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1a7749] text-center mb-12">
          Our Professional Carpet Cleaning Services
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-2">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md overflow-hidden 
              hover:shadow-xl hover:shadow-[#1a7749] hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={service.img}
                alt={`${service.title} by Elite Steamers`}
                className="w-full h-56 object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#1a7749] mb-2">{service.title}</h3>
                <p className="text-gray-700 text-sm">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-600 text-sm mt-6">
          We proudly serve London, Colchester, Chelmsford, Southampton, Portsmouth and nearby areas.
        </p>
      </section>

      {/* CTA Section */}
      <section
        className="relative bg-center bg-cover bg-no-repeat mt-5 mx-auto w-full rounded-[20px] text-white text-center py-20 px-4 md:px-10"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/40 rounded-[20px]" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4">Ready to Book?</h2>
          <p className="mb-6 text-lg text-[#b8ff95]">Schedule your carpet cleaning in minutes.</p>
          <Link to="/booking">
            <button className="bg-blue-600 cursor-pointer text-white font-semibold py-2 px-6 rounded-full 
              hover:shadow-xl hover:bg-blue-700 hover:-translate-y-0.5 transition duration-300">
              Book Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
