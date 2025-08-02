import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Helmet } from 'react-helmet-async';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { setIsAdmin } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', 'admin');
        setIsAdmin(true);
        navigate('/admin');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Error connecting to server');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 shadow-lg rounded bg-white">
      <Helmet>
        <title>Admin Login | CarpetCare</title>
        <meta name="description" content="Secure admin login page for CarpetCare. Access your admin dashboard to manage services, bookings, and more." />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content="Admin Login - CarpetCare" />
        <meta property="og:description" content="Login as admin to manage carpet cleaning service details." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.carpetcare.com/admin-login" />
        <meta property="og:image" content="https://www.carpetcare.com/assets/seo/admin-login-preview.png" />
      </Helmet>

      <h2 className="text-2xl font-bold mb-4 text-[#1a7749]">Admin Login</h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="bg-[#1a7749] text-white px-6 py-2 rounded hover:bg-emerald-700"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
