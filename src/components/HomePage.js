import React from 'react';
import { HOME_PARTY_IMAGE } from '../data/mockData';

const HomePage = ({ rooms, user, onNavigate, onSelectRoom }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <div className="container py-4 fade-in-up">
      {/* Hero Banner */}
      <div
        className="p-4 p-md-5 mb-5 rounded-4 shadow-sm"
        style={{ backgroundColor: 'var(--sage-soft)', border: '1px solid var(--border-sage)' }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <span className="badge-blush mb-3 d-inline-block">✨ Private Cinema & Celebration Suites</span>
            <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--text-charcoal)' }}>
              Make Every Celebration Feel Like a Movie Premiere
            </h1>
            <p className="lead mb-4" style={{ color: 'var(--text-muted)' }}>
              Book your own private theater room with pastel decor, complimentary cakes, dramatic smoke entry effects, and refreshing welcome drinks.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button className="btn-sage px-4 py-2" onClick={() => onNavigate('rooms')}>
                Explore Suites
              </button>
              {!isAdmin && (
                <button className="btn-outline-sage px-4 py-2" onClick={() => onSelectRoom(rooms[0])}>
                  Quick Book Now
                </button>
              )}
            </div>
          </div>
          <div className="col-lg-6">
            <img
              src={HOME_PARTY_IMAGE}
              alt="Let's Party Celebration Banner"
              className="img-fluid rounded-4 shadow-sm w-100"
              style={{ maxHeight: '380px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      {/* Occasion Cards */}
      <div className="text-center mb-4">
        <span className="badge-sage mb-2 d-inline-block">Curated Experiences</span>
        <h2 className="fw-bold">Celebrate Every Milestone in Privacy</h2>
      </div>
      <div className="row g-3 mb-5">
        {[
          { icon: '🎂', title: 'Birthday Parties', desc: 'Complimentary celebration cake & custom neon birthday wishes.' },
          { icon: '🥂', title: 'Anniversaries', desc: 'Candlelight pastel table styling & private romantic movie screening.' },
          { icon: '👑', title: 'Bride-to-Be', desc: 'Blush balloon arches, mocktail toast & photo-ready props.' },
          { icon: '💍', title: 'Proposals & Dates', desc: 'Dramatic smoke entry effect & personalized video montage on screen.' }
        ].map((item) => (
          <div key={item.title} className="col-sm-6 col-lg-3">
            <div className="pastel-card p-4 h-100 text-center">
              <div className="fs-1 mb-2">{item.icon}</div>
              <h5 className="fw-bold mb-2">{item.title}</h5>
              <p className="small text-muted mb-0">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Suite Previews */}
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-4">
        <div>
          <span className="badge-blush mb-2 d-inline-block">Our Private Rooms</span>
          <h2 className="fw-bold mb-0">Signature Theater Suites</h2>
        </div>
        <button className="btn-outline-sage btn-sm" onClick={() => onNavigate('rooms')}>
          View All Details →
        </button>
      </div>

      <div className="row g-4 mb-5">
        {rooms.map((room) => (
          <div key={room.id} className="col-lg-4">
            <div className="pastel-card overflow-hidden h-100 d-flex flex-column">
              <img
                src={room.image}
                alt={room.name}
                className="w-100"
                style={{ height: '220px', objectFit: 'cover' }}
              />
              <div className="p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge-sage">{room.capacity}</span>
                  <span className="fw-bold" style={{ color: 'var(--sage-dark)' }}>
                    ₹{room.basePrice} / {room.defaultHours} hrs
                  </span>
                </div>
                <h4 className="fw-bold mb-2">{room.name}</h4>
                <p className="small text-muted mb-3">{room.tagline}</p>

                <div className="d-flex flex-wrap gap-1 mb-4">
                  <span className="badge bg-light text-dark border">🎂 Free Cake</span>
                  <span className="badge bg-light text-dark border">🍹 {room.freeDrinks} Free Drinks</span>
                  {room.freeSmoke && <span className="badge bg-light text-dark border">🌫️ Free Smoke Entry</span>}
                </div>

                <div className="mt-auto">
                  {!isAdmin && (
                    <button className="btn-sage w-100" onClick={() => onSelectRoom(room)}>
                      Book {room.name}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Last Section Celebration Banner */}
      <div
        className="p-4 p-md-5 rounded-4 shadow-sm"
        style={{ backgroundColor: 'var(--surface-white)', border: '1px solid var(--border-sage)' }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <img
              src={HOME_PARTY_IMAGE}
              alt="Let's Party Banner"
              className="img-fluid rounded-4 shadow-sm w-100"
              style={{ maxHeight: '300px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-lg-6">
            <span className="badge-blush mb-2 d-inline-block">🎉 Celebration Ready</span>
            <h2 className="fw-bold mb-3">Ready to Host an Unforgettable Party?</h2>
            <p className="text-muted mb-4">
              From cozy 2-guest movie dates to 15-guest private gala screenings, every suite is set up with pastel decor, complimentary cake, and welcome drinks.
            </p>
            {!isAdmin && (
              <button className="btn-sage px-4 py-2" onClick={() => onSelectRoom(rooms[0])}>
                Book Your Suite Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
