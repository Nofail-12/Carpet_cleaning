import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const Services = () => {
  const services = [
    {
      title: 'Residential Carpet Cleaning',
      description:
        'Deep and eco-friendly carpet cleaning for homes, apartments, and villas in London, Colchester, Chelmsford, Southampton, and Portsmouth.',
      icon: '🏠',
    },
    {
      title: 'Commercial Carpet Cleaning',
      description:
        'Efficient carpet cleaning services for offices, hotels, and commercial buildings in major UK cities.',
      icon: '🏢',
    },
    {
      title: 'Stain & Odor Removal',
      description:
        'Advanced removal of pet stains, food spills, and unpleasant odors using safe, eco-friendly treatments.',
      icon: '🧼',
    },
    {
      title: 'Rug & Upholstery Cleaning',
      description:
        'Professional cleaning for rugs, sofas, mattresses, and other upholstery. Gentle on fabric and tough on dirt.',
      icon: '🛋️',
    },
    {
      title: 'Emergency Water Extraction',
      description:
        'Rapid flood and leak cleanup to prevent mold and restore carpet quality. Available 24/7 in London and nearby.',
      icon: '💧',
    },
    {
      title: 'Sanitization & Disinfection',
      description:
        'Carpet sanitization and disinfection that is safe for kids, pets, and allergy-sensitive individuals.',
      icon: '🧴',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Carpet Cleaning Services in UK | Elite Steamers</title>
        <meta
          name="description"
          content="Elite Steamers offers expert carpet cleaning, stain removal, and sanitization services in London, Colchester, Chelmsford, Southampton, and Portsmouth."
        />
        <meta
          name="keywords"
          content="Carpet Cleaning London, Stain Removal, Upholstery Cleaning, Sanitization, Water Extraction, Rug Cleaning UK"
        />
        <link rel="canonical" href="https://www.elitesteamers.co.uk/services" />

        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="Carpet Cleaning Services in UK | Elite Steamers" />
        <meta
          property="og:description"
          content="Elite Steamers offers expert carpet cleaning, stain removal, and sanitization services in UK."
        />
        <meta property="og:url" content="https://www.elitesteamers.co.uk/services" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.elitesteamers.co.uk/preview.jpg" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Carpet Cleaning Services in UK | Elite Steamers" />
        <meta
          name="twitter:description"
          content="Elite Steamers offers expert carpet cleaning, stain removal, and sanitization services in UK."
        />
        <meta name="twitter:image" content="https://www.elitesteamers.co.uk/preview.jpg" />
      </Helmet>

      <section className="bg-gray-100 min-h-screen py-20 px-4 md:px-10 lg:px-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1a7749]">
            Carpet Cleaning Services in London, Colchester, Chelmsford & More
          </h1>
          <p className="mt-4 text-gray-700 max-w-3xl mx-auto text-lg">
            We provide high-quality carpet cleaning, stain removal, and sanitization services across London,
            Colchester, Chelmsford, Southampton, and Portsmouth — for both residential and commercial properties.
          </p>
        </header>

        <h2 className="sr-only">
          List of professional carpet cleaning services in the United Kingdom
        </h2>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-[#e0f2e9] rounded-xl shadow-md p-6 text-center 
              hover:shadow-xl hover:shadow-[#1a7749] hover:-translate-y-2 transition-all duration-300"
              aria-label={service.title}
            >
              <div className="text-5xl mb-4" role="img" aria-label={service.title}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1a7749] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 text-sm">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
