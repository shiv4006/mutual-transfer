import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from './store';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/Profile';
import Feed from './pages/Feed';
import Chat from './pages/Chat';

function App() {
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="w-full mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to={user ? '/feed' : '/login'} />} />
          <Route path="/login" element={user ? <Navigate to="/feed" /> : <Login onLogin={user => dispatch(setUser(user))} />} />
          <Route path="/register" element={user ? <Navigate to="/feed" /> : <Register onRegister={user => dispatch(setUser(user))} />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
          <Route path="/chat/:id" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
