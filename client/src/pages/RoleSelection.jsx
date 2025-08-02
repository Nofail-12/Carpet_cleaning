import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RoleSelection = () => {
  const { setIsAdmin } = useAuth();
  const navigate = useNavigate();

  // Handle admin selection
  const handleAdminClick = () => {
    setIsAdmin(true);
    localStorage.setItem('role', 'admin'); // Persist role
    navigate('/admin-login'); // Navigate after setting state
  };

  // Handle customer selection
  const handleCustomerClick = () => {
    setIsAdmin(false);
    localStorage.setItem('role', 'customer'); // Persist role
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-emerald-700 to-lime-600 text-white">
      <div className="bg-white text-center p-10 rounded-xl shadow-lg w-[90%] max-w-md text-gray-800">
        <h1 className="text-2xl font-bold mb-6">Welcome to CarpetCare</h1>
        <p className="mb-6">Please choose how you want to continue:</p>
        <div className="space-y-4">
          <button
            onClick={handleAdminClick}
            className="w-full bg-[#1a7749] hover:bg-emerald-800 text-white py-2 px-4 rounded-lg transition"
          >
            Login as Admin
          </button>
          <button
            onClick={handleCustomerClick}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg transition mt-3"
          >
            Continue as Customer
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
