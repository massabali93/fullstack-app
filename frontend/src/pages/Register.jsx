import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('name', res.data.user.name);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="name" required value={form.name} onChange={onChange} placeholder="Your name" className="w-full px-3 py-2 border rounded" />
        <input name="email" required value={form.email} onChange={onChange} placeholder="Email" type="email" className="w-full px-3 py-2 border rounded" />
        <input name="password" required value={form.password} onChange={onChange} placeholder="Password" type="password" className="w-full px-3 py-2 border rounded" />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button type="submit" className="w-full py-2 bg-gray-900  text-white rounded">Register</button>
      </form>
    </div>
  );
}