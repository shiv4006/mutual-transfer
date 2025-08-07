import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store';
import { HiOutlineSwitchHorizontal } from 'react-icons/hi';

const Navbar = () => {
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();

  const location = useLocation();
  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-400 to-green-400 shadow w-full flex items-center justify-between px-6 py-3">
      <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-white tracking-tight select-none">
        <span className="bg-white rounded-full p-1 shadow-md"><HiOutlineSwitchHorizontal className="text-blue-600 text-2xl" /></span>
        <span className="ml-1">Mutual Transfer</span>
      </Link>
      <div className="flex items-center gap-2 sm:gap-4">
        {user ? (
          <>
            <Link to="/feed" className={`px-3 py-1 rounded-lg font-medium transition text-white hover:bg-blue-700/80 ${location.pathname === '/feed' ? 'bg-blue-700/80' : ''}`}>Feed</Link>
            <Link to="/profile" className={`px-3 py-1 rounded-lg font-medium transition text-white hover:bg-blue-700/80 ${location.pathname === '/profile' ? 'bg-blue-700/80' : ''}`}>Profile</Link>
            <button onClick={() => dispatch(logout())} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-medium ml-2 transition cursor-pointer">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={`px-3 py-1 rounded-lg font-medium transition text-white hover:bg-blue-700/80 ${location.pathname === '/login' ? 'bg-blue-700/80' : ''}`}>Login</Link>
            <Link to="/register" className={`px-3 py-1 rounded-lg font-medium transition text-white hover:bg-green-600/80 ${location.pathname === '/register' ? 'bg-green-600/80' : ''}`}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
