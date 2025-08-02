import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import bgImage from '../assets/images/booking-bg.webp';

const About = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-16 px-4 md:px-10 lg:px-20">
      {/* SEO */}
      <Helmet>
        <title>About Us | CarpetCare - Eco-Friendly Carpet Cleaning in UK</title>
        <meta name="description" content="Learn about CarpetCare – a trusted UK-based carpet cleaning company offering eco-friendly services in London, Chelmsford, Colchester & beyond." />
        <meta name="keywords" content="CarpetCare, carpet cleaning UK, eco-friendly carpet cleaning, Chelmsford carpet services, Colchester cleaning company, London carpet cleaners" />
        <link rel="canonical" href="https://www.carpetcare.pk/about" />
        
        {/* Open Graph for Facebook/LinkedIn */}
        <meta property="og:title" content="About CarpetCare | Eco-Friendly Carpet Cleaning UK" />
        <meta property="og:description" content="CarpetCare offers trusted, eco-conscious carpet cleaning across London, Colchester, Chelmsford & more. Learn more about our mission and values." />
        <meta property="og:url" content="https://www.carpetcare.pk/about" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.carpetcare.pk/og-image.jpg" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:title" content="About CarpetCare | UK’s Trusted Carpet Cleaning Experts" />
        <meta name="twitter:description" content="Discover our mission to deliver high-quality, eco-friendly carpet cleaning services across the UK." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.carpetcare.pk/og-image.jpg" />
      </Helmet>

      {/* About Header */}
      <section className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-[#1a7749] mb-10">
          About CarpetCare
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-12 text-center max-w-3xl mx-auto">
          At <span className="font-semibold text-[#1a7749]">CarpetCare</span>, we’ve been keeping homes and businesses spotless across London for over a decade.
          Our mission is to provide deep, safe, and eco-conscious cleaning that leaves carpets truly refreshed — and customers truly satisfied.
        </p>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              title: 'Experienced Team',
              desc: 'Our certified professionals bring years of experience and care to every job.',
              icon: '🧼',
            },
            {
              title: 'Eco-Friendly Methods',
              desc: 'We use non-toxic, biodegradable products that are safe for your family and pets.',
              icon: '🌿',
            },
            {
              title: 'Customer Satisfaction',
              desc: 'We aim for 100% satisfaction and won’t rest until you’re happy with our service.',
              icon: '👍',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#eaf7e1] border border-[#d7ebd3] p-6 rounded-xl shadow text-center 
              hover:shadow-lg hover:shadow-[#1a7749] hover:-translate-y-2.5 duration-300 transition "
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-amber-950 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="relative bg-center bg-cover bg-no-repeat mt-5 mx-auto w-full rounded-[20px] text-white text-center py-20 px-4 md:px-10"
              style={{backgroundImage:`url(${bgImage})`}}>
          <h2 className="text-3xl font-bold mb-4">Want to Learn More?</h2>
          <p className="mb-6 text-lg max-w-xl mx-auto">
            Reach out to us with your questions, or book your next carpet cleaning session today. We're here to help.
          </p>
          <Link to="/contact">
            <button className="bg-blue-600 cursor-pointer text-white font-semibold py-2 px-6 rounded-full 
              hover:shadow-xl hover:shadow-black hover:bg-blue-700 hover:-translate-y-0.5 duration-300 transition">
              Contact Us
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
