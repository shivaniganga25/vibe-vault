import React from 'react';

const Footer = ({ rooms, user, onNavigate, onSelectRoom }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <footer
      className="pt-5 pb-4 mt-5 border-top"
      style={{ borderColor: 'var(--border-sage)', backgroundColor: '#FFFFFF' }}
    >
      <div className="container">
        <div className="row g-4 pb-4">
          {/* Brand Summary */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span
                className="d-inline-flex align-items-center justify-content-center rounded-3"
                style={{ width: '36px', height: '36px', backgroundColor: 'var(--sage-soft)', fontSize: '1.1rem' }}
              >
                🎬
              </span>
              <span className="brand-font fs-4 fw-bold" style={{ color: 'var(--text-charcoal)' }}>
                Vibe Vault
              </span>
            </div>
            <p className="small text-muted mb-3">
              Private cinema & celebration lounges crafted with pastel aesthetics, complimentary celebration cakes, welcome mocktails, and memorable screening setups.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge-sage">Pastel Lounges</span>
              <span className="badge-blush">Private Screenings</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-sm-6 col-lg-4">
            <h6 className="fw-bold text-uppercase small mb-3" style={{ color: 'var(--sage-dark)', letterSpacing: '0.06em' }}>
              Quick Links
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none footer-link-btn"
                  onClick={() => onNavigate('home')}
                >
                  &gt; Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none footer-link-btn"
                  onClick={() => onNavigate('about')}
                >
                  &gt; About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none footer-link-btn"
                  onClick={() => onNavigate('rooms')}
                >
                  &gt; Suites & Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none footer-link-btn"
                  onClick={() => onNavigate('gallery')}
                >
                  &gt; Decor Gallery
                </button>
              </li>
              {!isAdmin && (
                <li>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-decoration-none footer-link-btn"
                    onClick={() => onSelectRoom(rooms[0])}
                  >
                    &gt; Book a Celebration
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none footer-link-btn"
                  onClick={() => onNavigate(user ? 'dashboard' : 'login')}
                >
                  &gt; {user ? (isAdmin ? 'Admin Control Panel' : 'My Bookings') : 'Login / My Bookings'}
                </button>
              </li>
            </ul>
          </div>

          {/* Lounge & Booking Info */}
          <div className="col-sm-6 col-lg-4">
            <h6 className="fw-bold text-uppercase small mb-3" style={{ color: 'var(--sage-dark)', letterSpacing: '0.06em' }}>
              Lounge & Booking Hours
            </h6>
            <ul className="list-unstyled small text-muted d-flex flex-column gap-2 mb-0">
              <li>📍 <strong>Suites:</strong> The Cozy Corner, The Social Lounge & The Grand Screening Room</li>
              <li>🕒 <strong>Daily Slots:</strong> 10:00 AM – 11:30 PM (2 to 5 Hour Durations)</li>
              <li>🎂 <strong>Perks:</strong> Complimentary Cakes, Welcome Mocktails & Decor Themes</li>
              <li>✉️ <strong>Support:</strong> hello@vibevault.com</li>
            </ul>
          </div>
        </div>

        <hr style={{ borderColor: 'var(--border-sage)' }} />

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 small text-muted pt-1">
          <div>
            © {new Date().getFullYear()} <strong>Vibe Vault</strong> Private Party Theaters. All Rights Reserved.
          </div>
          <div>
            Crafted in Natural Pastel Aesthetics
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
