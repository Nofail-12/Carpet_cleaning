import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../assets/images/Logo.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Booking', path: '/booking' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
    { name: 'Admin', path: '/admin-login' },
  ];

  return (
    <header className="bg-white/90 shadow-xl top-0 z-50 sticky">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 py-4 flex justify-between items-center">
        
        <Link to="/" className="items-center gap-2 flex">
          <img src={Logo} alt="Elite Steamers Carpet Cleaning Logo" className="h-18 w-18 ml-2" />
          <span className="text-[18px] font-semibold text-[#c21515]">ELITE STEAMERS</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-10" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-[#c21515] text-[17px] font-semibold hover:text-[#c21515e5] hover:underline transition duration-300 underline-offset-4 ${
                  isActive ? 'text-[#c21515e5] underline' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Hamburger Icon */}
        <button
          className="md:hidden text-[#1a7749] cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 bg-white border-t border-gray-200 shadow">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block py-2 font-semibold text-[#1a7749] hover:text-amber-950 transition ${
                  isActive ? 'text-amber-950 underline' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
