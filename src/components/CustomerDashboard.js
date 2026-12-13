import React from 'react';

const CustomerDashboard = ({ user, bookings, onNavigate }) => {
  const userBookings = bookings.filter(
    (b) => b.email.toLowerCase() === user.email.toLowerCase()
  );

  return (
    <div className="container py-4 fade-in-up">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <span className="badge-sage mb-2 d-inline-block">Customer Portal</span>
          <h2 className="fw-bold mb-0">Welcome back, {user.name}!</h2>
          <p className="text-muted small mb-0">Logged in as {user.email}</p>
        </div>
        <button className="btn-sage" onClick={() => onNavigate('rooms')}>
          + Book Another Celebration
        </button>
      </div>

      <h5 className="fw-bold mb-3">Your Private Theater Reservations</h5>

      {userBookings.length === 0 ? (
        <div className="pastel-card p-5 text-center">
          <h5 className="fw-bold mb-2">No Bookings Yet</h5>
          <p className="text-muted mb-3">
            You haven&apos;t reserved a private theater suite yet. Explore our suites to plan your celebration!
          </p>
          <button className="btn-sage" onClick={() => onNavigate('rooms')}>
            Explore Suites & Book Now
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {userBookings.map((booking) => (
            <div key={booking.id} className="col-md-6">
              <div className="pastel-card p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge-blush">ID: {booking.id}</span>
                  <span className="badge-sage">● {booking.status}</span>
                </div>
                <h4 className="fw-bold mb-1">{booking.roomName}</h4>
                <p className="text-muted small mb-3">
                  📅 {booking.date} • 🕒 {booking.slot} ({booking.duration} Hours)
                </p>

                <div className="p-3 rounded-3 mb-3" style={{ backgroundColor: 'var(--bg-cream)' }}>
                  <div className="small mb-1">🎨 <strong>Theme:</strong> {booking.theme}</div>
                  <div className="small mb-1">🎂 <strong>Cake:</strong> {booking.cake}</div>
                  <div className="small mb-1">🌫️ <strong>Smoke Effect:</strong> {booking.smokeEffect}</div>
                  <div className="small">🍹 <strong>Drinks:</strong> {booking.drinks}</div>
                </div>

                <div className="d-flex justify-content-between align-items-center">
                  <span className="small text-muted">Amount Paid ({booking.paymentMethod})</span>
                  <span className="fw-bold fs-5" style={{ color: 'var(--sage-dark)' }}>₹{booking.totalAmount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
