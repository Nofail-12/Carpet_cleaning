import React, { useState, useEffect } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const Booking = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    location: '',
    date: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value) => {
    setForm({ ...form, phone: value });
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 24);
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setShowModal(true);
        setForm({
          name: '',
          email: '',
          phone: '',
          service: '',
          location: '',
          date: '',
          message: '',
        });
      } else {
        alert('Failed to submit booking.');
      }
    } catch (error) {
      alert('Something went wrong.');
    }

    setLoading(false);
  };

  useEffect(() => {
    document.title = "Booking – Elite Steamers | Carpet Cleaning Services in UK";
  }, []);

  return (
    <div className="bg-[#f7f9fc] min-h-screen py-16 px-4 md:px-10 lg:px-20">
      <Helmet>
        <title>Book Carpet Cleaning | Elite Steamers | London, Colchester & Nearby</title>
        <meta
          name="description"
          content="Book your carpet cleaning service with Elite Steamers in London, Colchester, Chelmsford, Southampton & Portsmouth. Fast, eco-friendly & reliable!"
        />
        <meta
          name="keywords"
          content="Book Carpet Cleaning, Carpet Cleaning London, Elite Steamers Booking, Steam Carpet Cleaning, Carpet Cleaning Appointment"
        />
        <meta name="author" content="Elite Steamers" />
        <link rel="canonical" href="https://www.elitesteamers.co.uk/booking" />
        <meta property="og:title" content="Book Carpet Cleaning | Elite Steamers UK" />
        <meta
          property="og:description"
          content="Easily schedule your next carpet cleaning service with Elite Steamers. Trusted by hundreds across London and nearby areas."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.elitesteamers.co.uk/booking" />
        <meta
          property="og:image"
          content="https://www.elitesteamers.co.uk/images/hero-carpet.jpg"
        />
      </Helmet>

      <h1 className="text-4xl font-bold text-center text-[#1a7749] mb-10">
        Book a Carpet Cleaning
      </h1>

      <section aria-labelledby="booking-heading">
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-6 border border-[#d5e9d2]"
        >
          {/* Name */}
          <div>
            <label className="block font-semibold text-amber-950 mb-2">Full Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold text-amber-950 mb-2">Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
              />
            </div>
            <div>
              <label className="block font-semibold text-amber-950 mb-2">Phone Number *</label>
              <PhoneInput
                country={'gb'}
                onlyCountries={['gb']}
                disableDropdown={true}
                value={form.phone}
                onChange={handlePhoneChange}
                inputProps={{
                  required: true,
                  name: 'phone',
                }}
                inputStyle={{
                  width: '100%',
                  height: '48px',
                  borderRadius: '0.75rem',
                }}
                containerClass="border border-gray-300 rounded-xl"
              />
            </div>
          </div>

          {/* Service & Location */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold text-amber-950 mb-2">Select Service *</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
              >
                <option value="">-- Choose a Service --</option>
                <option value="Residential Carpet Cleaning">Residential Carpet Cleaning</option>
                <option value="Commercial Carpet Cleaning">Commercial Carpet Cleaning</option>
                <option value="Stain & Odor Removal">Stain & Odor Removal</option>
                <option value="Upholstery Cleaning">Upholstery Cleaning</option>
                <option value="Emergency Water Extraction">Emergency Water Extraction</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-amber-950 mb-2">Location *</label>
              <select
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
              >
                <option value="">-- Choose a Location --</option>
                <option value="London">London</option>
                <option value="Colchester">Colchester</option>
                <option value="Chelmsford">Chelmsford</option>
                <option value="Southampton">Southampton</option>
                <option value="Portsmouth">Portsmouth</option>
              </select>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block font-semibold text-amber-950 mb-2">Preferred Date & Time *</label>
            <input
              type="datetime-local"
              name="date"
              value={form.date}
              onChange={handleChange}
              min={getMinDateTime()}
              required
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block font-semibold text-amber-950 mb-2">
              Special Instructions <span className="text-gray-400 font-light">(Optional)</span>
            </label>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Any specific notes or requests..."
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a7749]"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-[#1a7749] text-white font-semibold py-3 px-6 rounded-xl transition ${
              loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-emerald-800'
            }`}
          >
            {loading ? 'Submitting...' : 'Submit Booking Request'}
          </button>
        </form>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full text-center space-y-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-[#1a7749]">Booking Confirmed 🎉</h2>
              <p className="text-gray-600">
                Thank you! Your carpet cleaning request has been received. We’ll contact you soon.
              </p>
              <button
                onClick={() => setShowModal(false)}
                className="mt-4 px-6 py-2 bg-[#1a7749] text-white rounded-lg hover:bg-emerald-800 transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Booking;
