import React, { useState } from 'react';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlinePhone, HiOutlineOfficeBuilding, HiOutlineLocationMarker } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Register = ({ onRegister }) => {
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', city: '', district: '', school: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      console.log("data: ", data);
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      localStorage.setItem('token', data.token);
      onRegister(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-400 to-green-400">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">Name</label>
            <div className="relative">
              <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">Email</label>
            <div className="relative">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">Password</label>
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">Phone</label>
            <div className="relative">
              <HiOutlinePhone className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="text"
                name="phone"
                placeholder="Enter your phone"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">City</label>
            <div className="relative">
              <HiOutlineLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="text"
                name="city"
                placeholder="Enter your city"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.city}
                onChange={handleChange}
              />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">District</label>
            <div className="relative">
              <HiOutlineOfficeBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="text"
                name="district"
                placeholder="Enter your district"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.district}
                onChange={handleChange}
              />
            </div>
          </div>
          <div>
            <label className="block text-left text-gray-700 font-medium mb-1">School</label>
            <div className="relative">
              <HiOutlineOfficeBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="text"
                name="school"
                placeholder="Enter your school"
                className="pl-10 pr-3 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.school}
                onChange={handleChange}
              />
            </div>
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button className="cursor-pointer"
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-blue-600 to-green-400 text-white font-bold rounded-lg hover:scale-105 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
