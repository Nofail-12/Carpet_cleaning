import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      className="bg-gray-100 text-[#e6ffe2] mt-12 rounded-t-[5px] shadow-inner"
      style={{ backgroundImage: "url('/src/assets/images/footer-bg.webp')" }}
      aria-label="Site Footer"
    >
      <div className="bg-cover bg-center bg-no-repeat text-white px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        itemScope
        itemType="https://schema.org/LocalBusiness"
      >
        {/* Company Info */}
        <section>
          <h2 className="text-xl font-bold text-amber-200 mb-4 tracking-wide" itemProp="name">
            CarpetCare
          </h2>
          <p className="text-sm leading-relaxed" itemProp="description">
            Bringing freshness to your home and office with eco-friendly and professional carpet cleaning services.
          </p>
        </section>

        {/* Quick Links */}
        <nav aria-label="Quick Links">
          <h3 className="text-lg font-semibold text-amber-200 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline hover:text-white transition" rel="noopener">Home</Link></li>
            <li><Link to="/services" className="hover:underline hover:text-white transition" rel="noopener">Services</Link></li>
            <li><Link to="/booking" className="hover:underline hover:text-white transition" rel="noopener">Booking</Link></li>
            <li><Link to="/contact" className="hover:underline hover:text-white transition" rel="noopener">Contact</Link></li>
            <li><Link to="/about" className="hover:underline hover:text-white transition" rel="noopener">About</Link></li>
          </ul>
        </nav>

        {/* Contact Info */}
        <section aria-label="Contact Information">
          <h3 className="text-lg font-semibold text-amber-200 mb-4">Contact Us</h3>
          <address className="text-sm not-italic space-y-1" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
            <p><span aria-hidden="true">📞</span> <a href="tel:+441234567" className="hover:underline" itemProp="telephone">+44 123 4567</a></p>
            <p><span aria-hidden="true">✉️</span> <a href="mailto:info@carpetcare.pk" className="hover:underline" itemProp="email">info@carpetcare.pk</a></p>
            <p itemProp="addressLocality">📍 London</p>
            <p itemProp="addressLocality">📍 Colchester</p>
            <p itemProp="addressLocality">📍 Chelmsford</p>
            <p itemProp="addressLocality">📍 Southampton</p>
            <p itemProp="addressLocality">📍 Portsmouth</p>
          </address>
        </section>
      </div>

      <hr />

      <div className="text-center text-sm text-amber-100 py-4 rounded-b-[10px]">
        <small>
          © {new Date().getFullYear()} <span itemProp="name">CarpetCare</span>. All rights reserved.
        </small>
      </div>
    </footer>
  );
};

export default Footer;
