import React from 'react';
import { HOME_PARTY_IMAGE, ROOM_2_IMAGE } from '../data/mockData';

const AboutPage = ({ rooms, user, onNavigate, onSelectRoom }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <div className="container py-4 fade-in-up">
      {/* Header Banner */}
      <div
        className="p-4 p-md-5 mb-5 rounded-4 shadow-sm"
        style={{ backgroundColor: 'var(--sage-soft)', border: '1px solid var(--border-sage)' }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <span className="badge-blush mb-3 d-inline-block">🌿 About Vibe Vault</span>
            <h1 className="display-5 fw-bold mb-3" style={{ color: 'var(--text-charcoal)' }}>
              Private Cinema Lounges Designed for Joyful Gatherings
            </h1>
            <p className="lead mb-4" style={{ color: 'var(--text-muted)' }}>
              Vibe Vault brings together cozy theater acoustics, pastel celebration styling, and effortless slot booking so every birthday, anniversary, date night, and squad screening feels special.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button className="btn-sage px-4 py-2" onClick={() => onNavigate('rooms')}>
                Explore Suites & Packages
              </button>
              {!isAdmin && (
                <button className="btn-outline-sage px-4 py-2" onClick={() => onSelectRoom(rooms[0])}>
                  Book a Suite
                </button>
              )}
            </div>
          </div>
          <div className="col-lg-6">
            <img
              src={ROOM_2_IMAGE}
              alt="Vibe Vault Celebration Lounge"
              className="img-fluid rounded-4 shadow-sm w-100"
              style={{ maxHeight: '360px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      {/* Our Story & Promise */}
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div className="pastel-card p-4 p-md-5 h-100">
            <span className="badge-sage mb-2 d-inline-block">Our Story</span>
            <h2 className="fw-bold mb-3">Why We Created Vibe Vault</h2>
            <p className="text-muted mb-3">
              Traditional cinema halls can feel crowded and impersonal when you want to celebrate a milestone with your closest circle. We designed Vibe Vault as a calm, inviting pastel sanctuary where you control the screen, the ambiance, and the celebration moments.
            </p>
            <p className="text-muted mb-0">
              Whether you are hosting a quiet 2-guest screening in <strong>The Cozy Corner</strong> or a lively 15-guest gathering in <strong>The Grand Screening Room</strong>, every space is prepared ahead of your arrival.
            </p>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="pastel-card p-4 p-md-5 h-100">
            <span className="badge-blush mb-2 d-inline-block">What Sets Us Apart</span>
            <h2 className="fw-bold mb-3">Thoughtful Celebration Perks</h2>
            <ul className="list-unstyled text-muted mb-0">
              <li className="mb-3">🎬 <strong>Private Big-Screen Viewing:</strong> Enjoy movies, sports, or custom slideshows in your own suite.</li>
              <li className="mb-3">🎂 <strong>Celebration-Ready Add-Ons:</strong> Complimentary celebration cakes, decor themes, welcome mocktails, and dramatic smoke entry options.</li>
              <li className="mb-3">🕒 <strong>Flexible Durations:</strong> Choose 2 to 5 hour slots with automatic time-slot calculation.</li>
              <li className="mb-0">✨ <strong>Pastel Comfort & Privacy:</strong> Warm lighting, plush seating, and dedicated hospitality.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom CTA Strip */}
      <div
        className="p-4 p-md-5 rounded-4 shadow-sm"
        style={{ backgroundColor: 'var(--surface-white)', border: '1px solid var(--border-sage)' }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-5">
            <img
              src={HOME_PARTY_IMAGE}
              alt="Let's Party at Vibe Vault"
              className="img-fluid rounded-4 shadow-sm w-100"
              style={{ maxHeight: '240px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-lg-7">
            <span className="badge-sage mb-2 d-inline-block">Plan Your Next Event</span>
            <h3 className="fw-bold mb-2">Ready to Pick Your Theme & Time Slot?</h3>
            <p className="text-muted mb-4">
              Browse our decoration gallery or jump straight into customizing your private theater reservation.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button className="btn-outline-sage px-4 py-2" onClick={() => onNavigate('gallery')}>
                View Decor Gallery
              </button>
              {!isAdmin && (
                <button className="btn-sage px-4 py-2" onClick={() => onSelectRoom(rooms[0])}>
                  Start Booking
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
