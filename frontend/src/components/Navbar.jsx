import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="text-2xl font-bold border-e-lime-900 ">DevLaunch</div>
          <div className="text-sm text-gray-500">WELCOME</div>
        </div>
        <div className="flex items-center space-x-4">
          <Link className="text-gray-600 hover:text-indigo-600" to="/">Home</Link>
          {token ? (
            <>
              <Link className="text-gray-600 hover:text-indigo-600" to="/dashboard">Dashboard</Link>
              <span className="text-sm text-gray-700">{name}</span>
              <button onClick={logout} className="px-3 py-1 rounded bg-red-100 text-red-600 text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link className="text-gray-600 hover:text-indigo-600" to="/login">Login</Link>
              <Link className="px-3 py-1 rounded bg-purple-950 text-white text-sm" to="/register">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}