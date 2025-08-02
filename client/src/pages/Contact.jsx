import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const contactData = { ...form };

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactData),
      });

      if (res.ok) {
        alert('Thank you! We will get back to you soon.');
        setForm({ name: '', email: '', message: '' });
      } else {
        alert('Failed to submit contact form.');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us – Elite Steamers | Carpet Cleaning Services in UK</title>
        <meta name="description" content="Get in touch with Elite Steamers for professional carpet cleaning services in London, Colchester, Chelmsford, and nearby UK cities." />
        <meta name="keywords" content="carpet cleaning, contact elite steamers, London cleaning service, professional carpet care, Chelmsford, Colchester" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Tags */}
        <meta property="og:title" content="Contact Us – Elite Steamers" />
        <meta property="og:description" content="Reach out to Elite Steamers for affordable and reliable carpet cleaning services in the UK." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.elitesteamers.co.uk/contact" />
        <meta property="og:image" content="https://www.elitesteamers.co.uk/seo-contact.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Elite Steamers" />
        <meta name="twitter:description" content="Reach out to Elite Steamers for affordable carpet cleaning services in London and nearby cities." />
        <meta name="twitter:image" content="https://www.elitesteamers.co.uk/seo-contact.jpg" />

        <link rel="canonical" href="https://www.elitesteamers.co.uk/contact" />
      </Helmet>

      <div className="bg-gray-100 min-h-screen py-16 px-4 md:px-10 lg:px-20">
        <h1 className="text-4xl font-bold text-center text-[#1a7749] mb-14">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white border border-[#d7ebd3] p-8 rounded-xl shadow space-y-6" aria-label="Contact form">
            <div>
              <label htmlFor="name" className="block font-semibold text-amber-950 mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                id="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block font-semibold text-amber-950 mb-2">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-semibold text-amber-950 mb-2">Your Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={form.message}
                onChange={handleChange}
                className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
                placeholder="Let us know how we can help..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1a7749] text-white font-semibold py-3 px-6 rounded cursor-pointer hover:bg-emerald-800 transition duration-300"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="bg-[#eaf7e1] border border-[#d7ebd3] rounded-xl shadow p-8 text-[#1a7749] space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-amber-950 mb-3">Our Office</h2>
              <p className="font-medium">123 Clean Street</p>
              <p>London, United Kingdom</p>
              <p>ZIP: 54000</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-amber-950 mb-1">Phone</h2>
              <p className="font-medium">+44 111 1234567</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-amber-950 mb-1">Email</h2>
              <p className="font-medium">info@carpetcare.pk</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-amber-950 mb-1">Working Hours</h2>
              <p className="font-medium">Mon - Sat: 9:00 AM - 6:00 PM</p>
              <p className="font-medium">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
