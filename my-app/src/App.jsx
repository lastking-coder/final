import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './page/Navbar';
import Home from './page/Home';
import Service from './page/Service';
import About from './page/About';
import Contact from './page/Contact';
import AdminPanel from './AdminPanel'; // 👈 import the component
import './App.css';

const DEFAULT_ADMIN_PASSWORD = 'admin123';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error("Error fetching from Django:", err));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === DEFAULT_ADMIN_PASSWORD) {
      setIsAdmin(true);
      setPassword('');
    } else {
      alert('Incorrect password');
    }
  };

  const handleApprove = (idx) => {
    setBookings(prev =>
      prev.map((b, i) =>
        i === idx ? { ...b, status: 'approved' } : b
      )
    );
  };

  return (
    <div style={{ background: 'black', minHeight: '100vh', color: 'white' }}>
      <Navbar />

      {/* Admin login */}
      <div style={{ margin: 20 }}>
        {!isAdmin && (
          <form onSubmit={handleLogin} style={{ marginTop: 10 }}>
            <h3>Admin Login</h3>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
          </form>
        )}
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/service"
          element={
            <Service
              bookings={bookings}
              setBookings={setBookings}
              isAdmin={isAdmin}
              onApprove={handleApprove}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/admin"
          element={
            isAdmin ? (
              <AdminPanel
                selectedItem="Wedding Package"
                price={0}
                bookingDetails={bookings}
              />
            ) : (
              <p style={{ color: 'red', padding: 20 }}>Unauthorized access</p>
            )
          }
        />
      </Routes>

      <div>
        <p>{message}</p>
      </div>
    </div>
  );
}
