import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Dashboard() {
  const [me, setMe] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/auth/me');
        setMe(res.data);
        const hello = await api.get('/hello');
        setMessage(hello.data.message);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      {me ? (
        <div className="mt-6 bg-white p-4 rounded shadow">
          <p className="text-gray-700">Welcome back, <strong>{me.name}</strong> ({me.email})</p>
          <p className="mt-3 text-sm text-indigo-600">API says: {message}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}