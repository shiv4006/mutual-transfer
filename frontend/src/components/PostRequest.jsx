import React, { useState } from 'react';

const PostRequest = ({ onPost, onClose }) => {
  const [form, setForm] = useState({ desiredSchool: '', desiredCity: '', desiredDistrict: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to post request');
      setSuccess('Request posted successfully!');
      setForm({ desiredSchool: '', desiredCity: '' });
      if (onPost) onPost();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative bg-gradient-to-br from-green-100 via-blue-100 to-blue-50 p-6 rounded-xl shadow-xl mb-8 max-w-xl mx-auto border border-green-300">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 bg-white text-gray-500 hover:bg-red-100 hover:text-red-600 rounded-full w-10 h-10 flex items-center justify-center shadow-md border border-gray-200 z-20 transition-all duration-200 cursor-pointer"
        aria-label="Close"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <h3 className="text-xl font-bold mb-4 text-blue-700">Post a Transfer Request</h3>
      {success && <div className="mb-2 text-green-600">{success}</div>}
      {error && <div className="mb-2 text-red-500">{error}</div>}
      <div className="mb-4">
        <label className="block mb-1 font-medium text-blue-700">Desired School</label>
        <input name="desiredSchool" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.desiredSchool} onChange={handleChange} required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium text-blue-700">Desired City</label>
        <input name="desiredCity" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.desiredCity} onChange={handleChange} required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium text-blue-700">Desired District</label>
        <input name="desiredDistrict" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.desiredDistrict} onChange={handleChange} required />
      </div>
      <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-green-400 text-white py-2 rounded-lg font-bold hover:scale-105 transition" disabled={loading}>
        {loading ? 'Posting...' : 'Post Request'}
        {/* Add cursor-pointer for button */}
        {loading ? 'Posting...' : 'Post Request'}
      </button>
    </form>
  );
}

export default PostRequest;
