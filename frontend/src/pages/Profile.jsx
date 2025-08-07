import React, { useEffect, useState } from 'react';
import EditRequest from '../components/EditRequest';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../store';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineOfficeBuilding } from 'react-icons/hi';

const Profile = () => {
  const [editingRequest, setEditingRequest] = useState(null);
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();
  const [form, setForm] = useState(user || {});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      city: user?.city || '',
      district: user?.district || '',
      school: user?.school || ''
    });
    // Fetch user's transfer requests
    const fetchRequests = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer-requests/mine`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        setRequests(data);
      } catch (err) {
        setRequests([]);
      }
    };
    fetchRequests();
  }, [user]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Update failed');
      dispatch(setUser(data));
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  console.log("user: ", user);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-blue-400 to-green-400">
      <div className="w-[90vw] max-w-3xl rounded-2xl shadow-2xl p-0 bg-white/10 backdrop-blur-lg border border-blue-100 flex flex-col gap-8 py-8 px-2 sm:px-8">
        {/* User Details Form */}
        <div className="w-full flex flex-col justify-center items-center">
          <div className="bg-gradient-to-br from-green-100 via-blue-100 to-blue-50 border border-green-300 rounded-xl shadow-lg p-8 w-full">
            <form onSubmit={handleSubmit} className="space-y-4 bg-gradient-to-br from-green-100 via-blue-100 to-blue-50 p-6 rounded-xl">
              <h2 className="text-3xl font-extrabold mb-6 text-blue-700 text-center">My Profile</h2>
              {success && <div className="mb-4 text-green-600">{success}</div>}
              {error && <div className="mb-4 text-red-500">{error}</div>}
              <div className="flex items-center gap-2">
                <HiOutlineUser className="text-blue-400 text-xl" />
                <input name="name" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.name || ''} onChange={handleChange} required placeholder="Name" />
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineMail className="text-blue-400 text-xl" />
                <input name="email" type="email" className="w-full border rounded px-3 py-2 bg-gray-100 bg-gradient-to-r from-blue-50 to-green-50" value={form.email || ''} disabled placeholder="Email" />
              </div>
              <div className="flex items-center gap-2">
                <HiOutlinePhone className="text-blue-400 text-xl" />
                <input name="phone" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.phone || ''} onChange={handleChange} placeholder="Phone" />
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineLocationMarker className="text-blue-400 text-xl" />
                <input name="city" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.city || ''} onChange={handleChange} placeholder="City" />
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineOfficeBuilding className="text-blue-400 text-xl" />
                <input name="district" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.district || ''} onChange={handleChange} placeholder="District" />
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineOfficeBuilding className="text-blue-400 text-xl" />
                <input name="school" className="w-full border rounded px-3 py-2 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100" value={form.school || ''} onChange={handleChange} placeholder="School" />
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-green-400 text-white py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
        {/* Separator */}
        <div className="w-full flex items-center justify-center py-4">
          <div className="w-full h-0.5 bg-gradient-to-r from-blue-400 via-green-400 to-blue-400 opacity-40 rounded-full"></div>
        </div>
        {/* Requests Section */}
        <div className="w-full flex flex-col">
          <h3 className="text-2xl font-bold mb-4 text-blue-700 text-center">My Transfer Requests</h3>
          {requests.length === 0 ? (
            <div className="text-gray-500">No transfer requests yet.</div>
          ) : (
            <div className="grid gap-6 grid-cols-1">
              {requests.map(req => (
                <div key={req._id} className={`rounded-2xl shadow-xl p-8 flex flex-col border hover:scale-[1.02] transition-all duration-200 ${req.status === 'open' ? 'bg-gradient-to-br from-green-100 via-blue-100 to-blue-50 border-green-300' : 'bg-gradient-to-br from-gray-200 via-gray-100 to-gray-50 border-gray-300'}`}>
                  {/* Header with Edit button (only for open requests) */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-green-400 to-blue-400 bg-clip-text text-transparent">{req.desiredSchool || 'Transfer Request'}</h3>
                    {req.status === 'open' && (
                      <button
                        className="bg-white text-blue-600 border border-blue-200 rounded-full shadow px-3 py-1 font-bold hover:bg-blue-100 hover:text-blue-800 transition cursor-pointer"
                        onClick={() => setEditingRequest(req)}
                        aria-label="Edit"
                      >Edit</button>
                    )}
                  </div>
                  {/* Subheader */}
                  <div className="mb-4 font-semibold text-lg bg-gradient-to-r from-blue-600 via-green-400 to-blue-400 bg-clip-text text-transparent">Desired by: {req.desiredCity || '-'}, {req.desiredDistrict || '-'}</div>
                  {/* Details */}
                  <div className="grid grid-cols-1 gap-2 mb-4">
                    <div><span className="font-semibold text-emerald-700">Current School:</span> <span className="font-medium text-emerald-900">{user?.school || '-'}</span></div>
                    <div><span className="font-semibold text-emerald-700">Current City:</span> <span className="font-medium text-emerald-900">{user?.city || '-'}</span></div>
                    <div><span className="font-semibold text-emerald-700">Current District:</span> <span className="font-medium text-emerald-900">{user?.district || '-'}</span></div>
                  </div>
                  {/* Footer: Status badge and Close button justify-between */}
                  <div className="flex items-center justify-between w-full mt-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${req.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>{req.status}</span>
                    {req.status === 'open' && (
                      <button
                        className="mt-0 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition cursor-pointer"
                        onClick={async () => {
                          try {
                            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer-requests/${req._id}/close`, {
                              method: 'POST',
                              headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                            });
                            if (res.ok) {
                              setRequests(requests => requests.map(r => r._id === req._id ? { ...r, status: 'accepted' } : r));
                            }
                          } catch { }
                        }}
                      >Close Request</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          {/* Edit Request Pop-up */}
          {editingRequest && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fadeIn">
              <div className="relative scale-100 animate-popUp w-[90vw] max-w-2xl">
                <EditRequest
                  request={editingRequest}
                  onClose={() => setEditingRequest(null)}
                  onEdit={updated => {
                    setEditingRequest(null);
                    setRequests(requests => requests.map(r => r._id === updated._id ? updated : r));
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
