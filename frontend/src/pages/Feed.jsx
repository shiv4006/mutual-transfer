import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PostRequest from '../components/PostRequest';

const Feed = () => {
  const user = useSelector(state => state.user.user);
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState({ district: '', school: '', block: '' });
  const [filtered, setFiltered] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer-requests`);
      const data = await res.json();
      console.log(data); // Add this line
      setRequests(data);
      setFiltered(data);
    } catch {
      setRequests([]);
      setFiltered([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    let filtered = requests;
    let mine = [];
    if (user) {
      mine = requests.filter(r => String(r.user?._id) === String(user.id));
      filtered = filtered.filter(r => String(r.user?._id) !== String(user.id));

      console.log("req: ", requests);
      console.log("user id: ", user);
      console.log("min: " + mine);
    }
    if (search.district) filtered = filtered.filter(r => r.user?.district?.toLowerCase().includes(search.district.toLowerCase()));
    if (search.school) filtered = filtered.filter(r => r.user?.school?.toLowerCase().includes(search.school.toLowerCase()));
    if (search.block) filtered = filtered.filter(r => r.user?.block?.toLowerCase().includes(search.block.toLowerCase()));
    setFiltered(filtered);
    setMyRequests(mine);
  }, [search, requests, user]);

  // Pop-up state for contact info
  const [contactPopup, setContactPopup] = useState({ open: false, email: '', phone: '' });

  const handleContact = async (req) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer-requests/${req._id}/contact`);
      const data = await res.json();
      setContactPopup({ open: true, email: data.email || '', phone: data.phone || '' });
    } catch {
      setContactPopup({ open: true, email: '', phone: '' });
    }
  };

  const [showPostForm, setShowPostForm] = useState(false);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 via-blue-400 to-green-400 py-8">
      <div className="w-full max-w-6xl">
        {/* Raise Request Card */}
        {!showPostForm && (
          <div className="mb-8 flex justify-center">
            <div className="bg-gradient-to-br from-blue-100 via-green-100 to-blue-50 border border-blue-300 rounded-xl shadow-lg p-6 flex flex-col items-center max-w-md">
              <h3 className="text-xl font-bold text-blue-700 mb-2">Want to raise a transfer request?</h3>
              <p className="text-gray-600 mb-4 text-center">Click below to post your own transfer request and connect with other teachers.</p>
              <button
                className="bg-gradient-to-r from-blue-600 to-green-400 text-white px-6 py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer"
                onClick={() => setShowPostForm(true)}
              >Raise a Request</button>
            </div>
          </div>
        )}
        {/* Pop-up Form */}
        {showPostForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fadeIn">
            <div className="relative scale-100 animate-popUp w-[90vw] max-w-2xl">
              <PostRequest onPost={() => { setShowPostForm(false); fetchRequests(); }} onClose={() => setShowPostForm(false)} />
            </div>
          </div>
        )}
        {/* My Requests Section */}
        <h2 className="text-2xl font-bold mb-4 text-blue-700 text-center">Your Transfer Request</h2>
        <div className="mb-8 flex flex-col items-center">
          {myRequests.length === 0 ? (
            <div className="text-gray-500">You have not posted any transfer request yet.</div>
          ) : (
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {myRequests.map(req => (
                <div key={req._id} className={`rounded-2xl shadow-xl p-8 flex flex-col justify-between border hover:scale-[1.02] transition-all duration-200 bg-gradient-to-br from-blue-200 via-green-100 to-blue-50 border-blue-300`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xl font-bold text-blue-800">{req.desiredSchool} <span className="text-gray-500">({req.desiredCity})</span> <span className="text-green-700 font-semibold">[{req.desiredDistrict}]</span></div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${req.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>{req.status}</span>
                  </div>
                  <div className="text-gray-600 mb-1">District: <span className="font-medium">{req.user?.district || '-'}</span></div>
                  <div className="text-gray-600 mb-1">Block: <span className="font-medium">{req.user?.block || '-'}</span></div>
                  <div className="text-gray-600 mb-1">Current School: <span className="font-medium">{req.user?.school || '-'}</span></div>
                  <div className="text-gray-600 mb-1">Posted by: <span className="font-medium">{req.user?.name || 'Anonymous'}</span></div>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Separator */}
        <div className="w-full flex items-center mb-8">
          <div className="flex-grow border-t-2 border-blue-300"></div>
          <span className="mx-4 text-blue-500 font-bold text-lg">Other Open Requests</span>
          <div className="flex-grow border-t-2 border-blue-300"></div>
        </div>
        {/* All Open Requests Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 justify-center px-1">
          <input
            className="border rounded-lg px-4 py-2 w-full md:w-48 shadow focus:ring-2 focus:ring-blue-400 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100"
            placeholder="Search by District"
            value={search.district}
            onChange={e => setSearch({ ...search, district: e.target.value })}
          />
          <input
            className="border rounded-lg px-4 py-2 w-full md:w-48 shadow focus:ring-2 focus:ring-blue-400 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100"
            placeholder="Search by School"
            value={search.school}
            onChange={e => setSearch({ ...search, school: e.target.value })}
          />
          <input
            className="border rounded-lg px-4 py-2 w-full md:w-48 shadow focus:ring-2 focus:ring-blue-400 bg-gradient-to-r from-blue-50 to-green-50 focus:bg-gradient-to-r focus:from-blue-100 focus:to-green-100"
            placeholder="Search by Block"
            value={search.block}
            onChange={e => setSearch({ ...search, block: e.target.value })}
          />
        </div>
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-500">No requests found.</div>
        ) : (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-1">
            {filtered.map(req => (
              <div key={req._id} className={`rounded-2xl shadow-xl p-8 flex flex-col border hover:scale-[1.02] transition-all duration-200 ${req.status === 'open' ? 'bg-gradient-to-br from-green-100 via-blue-100 to-blue-50 border-green-300' : 'bg-gradient-to-br from-gray-200 via-gray-100 to-gray-50 border-gray-300'}`}>
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-green-400 to-blue-400 bg-clip-text text-transparent">{req.desiredSchool || 'Transfer Request'}</h3>
                </div>
                {/* Subheader */}
                <div className="mb-4 font-semibold text-lg bg-gradient-to-r from-blue-600 via-green-400 to-blue-400 bg-clip-text text-transparent">Posted by: {req.user?.name || 'Anonymous'}</div>
                {/* Details */}
                <div className="grid grid-cols-1 gap-2 mb-4">
                  <div><span className="font-semibold text-emerald-700">Desired City:</span> <span className="font-medium text-emerald-900">{req.desiredCity || '-'}</span></div>
                  <div><span className="font-semibold text-emerald-700">Desired District:</span> <span className="font-medium text-emerald-900">{req.desiredDistrict || '-'}</span></div>
                  <div><span className="font-semibold text-emerald-700">Current School:</span> <span className="font-medium text-emerald-900">{req.user?.school || '-'}</span></div>
                  <div><span className="font-semibold text-emerald-700">Current City:</span> <span className="font-medium text-emerald-900">{req.user?.city || '-'}</span></div>
                  <div><span className="font-semibold text-emerald-700">Current District:</span> <span className="font-medium text-emerald-900">{req.user?.district || '-'}</span></div>
                </div>
                {/* Footer: Open badge and Chat button justify-between */}
                {user && req.user && String(user._id) !== String(req.user._id) && (
                  <div className="flex items-center justify-between w-full mt-6">
                    {req.status === 'open' ? (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Open</span>
                    ) : <span></span>}
                    <button className="bg-gradient-to-r from-blue-600 to-green-400 text-white px-6 py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer" onClick={() => handleContact(req)}>Contact</button>
                  </div>
                )}
                {/* Contact Info Pop-up */}
                {contactPopup.open && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fadeIn w-screen h-screen">
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-none shadow-none p-0 w-full h-full">
                      <div className="w-full h-full flex flex-col items-center justify-center">
                        <h3 className="text-4xl font-bold mb-8 text-blue-700">Contact Information</h3>
                        <div className="mb-4 text-2xl"><span className="font-semibold">Email:</span> <span className="text-blue-700">{contactPopup.email || 'Not available'}</span></div>
                        <div className="mb-8 text-2xl"><span className="font-semibold">Phone:</span> <span className="text-green-700">{contactPopup.phone || 'Not available'}</span></div>
                        <button className="bg-gradient-to-r from-blue-600 to-green-400 text-white px-8 py-4 rounded-lg font-bold text-xl hover:scale-105 transition cursor-pointer" onClick={() => setContactPopup({ open: false, email: '', phone: '' })}>Close</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
