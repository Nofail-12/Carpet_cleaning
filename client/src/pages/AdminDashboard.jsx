import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Helmet } from 'react-helmet-async';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedOut, setLoggedOut] = useState(false);
  const navigate = useNavigate();
  const { setIsAdmin } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token || loggedOut) return;

    fetch('http://localhost:5000/api/bookings', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          navigate('/admin-login', { replace: true });
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) setBookings(data);
      })
      .catch((err) => {
        console.error(err);
        navigate('/admin-login', { replace: true });
      })
      .finally(() => setLoading(false));
  }, [navigate, loggedOut]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsAdmin(false);
    setLoggedOut(true);
    navigate('/', { replace: true });
  };

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <Helmet>
        <title>Admin Dashboard – Carpet Cleaning Services</title>
        <meta name="description" content="Manage customer bookings, service details, and service locations in the admin dashboard of the Carpet Cleaning Services platform." />
        <link rel="canonical" href="http://localhost:5173/admin-dashboard" />
      </Helmet>

      <section className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-[#1a7749] mb-6">
          Admin Booking Dashboard
        </h1>
        <button
          className="bg-red-500 text-white font-semibold py-2 px-6 rounded-full cursor-pointer h-[45px]
            hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl hover:shadow-black duration-300 transition"
          onClick={handleLogout}
        >
          Logout
        </button>
      </section>

      {loading ? (
        <p className="text-center text-gray-600">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="text-center text-gray-600">No bookings found.</p>
      ) : (
        <section className="overflow-x-auto mt-8">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-[#1a7749] text-white">
              <tr>
                <th scope="col" className="py-3 px-4">Name</th>
                <th scope="col" className="py-3 px-4">Email</th>
                <th scope="col" className="py-3 px-4">Phone</th>
                <th scope="col" className="py-3 px-4">Service</th>
                <th scope="col" className="py-3 px-4">Location</th>
                <th scope="col" className="py-3 px-4">Date</th>
                <th scope="col" className="py-3 px-4">Message</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr key={index} className="border-b hover:bg-gray-100">
                  <td className="py-3 px-4">{booking.name}</td>
                  <td className="py-3 px-4">{booking.email}</td>
                  <td className="py-3 px-4">{booking.phone}</td>
                  <td className="py-3 px-4">{booking.service}</td>
                  <td className="py-3 px-4">{booking.location}</td>
                  <td className="py-3 px-4">
                    {new Date(booking.date).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">{booking.message || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
};

export default AdminDashboard;
