import React from 'react';

const AdminPanel = ({ selectedItem, price, bookingDetails }) => (
  <div style={{ padding: '20px' }}>
    <h2>Admin Panel</h2>
    <div>
      <strong>Selected Item:</strong> {selectedItem}
    </div>
    <div>
      <strong>Base Price:</strong> ${price}
    </div>

    <h3>Bookings</h3>
    {bookingDetails.length === 0 ? (
      <p>No bookings yet.</p>
    ) : (
      bookingDetails.map((booking, index) => (
        <div key={index} style={{ border: '1px solid gray', marginBottom: 10, padding: 10 }}>
          <p><strong>Name:</strong> {booking.fullName}</p>
          <p><strong>Email:</strong> {booking.email}</p>
          <p><strong>Phone:</strong> {booking.phone}</p>
          <p><strong>Date:</strong> {booking.date}</p>
          <p><strong>Status:</strong> {booking.status}</p>
          <p><strong>Total Price:</strong> ${booking.totalPrice}</p>
          <p><strong>Services:</strong></p>
      <ul>
  {(booking.selectedServices || []).map((s, i) => (
    <li key={i}>{s.name} - ${s.price}</li>
  ))}
</ul>

        </div>
      ))
    )}
  </div>
);

export default AdminPanel;
