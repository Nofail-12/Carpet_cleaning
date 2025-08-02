import './App.css';
import Home from '../pages/Home';
import React from 'react';
import Header from './Header';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Footer from './Footer';
import Services from '../pages/Services';
import Booking from '../pages/Booking';
import Contact from '../pages/Contact';
import About from '../pages/About';
import AdminDashboard from '../pages/AdminDashboard';
import AdminLogin from '../pages/AdminLogin';
import { useAuth } from '../context/AuthContext';

function App() {
  const location = useLocation();
  const { isAdmin, setIsAdmin } = useAuth();

  const hideHeaderFooter =
    location.pathname === '/admin-login' ||
    location.pathname === '/admin';

  return (
    <>
      {!hideHeaderFooter && <Header setAdmin={setIsAdmin} />}

      <Routes>
        
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={isAdmin ? <AdminDashboard /> : <Navigate to="/" />}
        />
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {!hideHeaderFooter && <Footer />}
    </>
  );
}

export default App;
