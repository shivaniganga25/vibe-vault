import React from 'react';

const RoomsPage = ({ rooms, packages, user, onSelectRoom }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <div className="container py-4 fade-in-up">
      <div className="text-center mb-5">
        <span className="badge-sage mb-2 d-inline-block">Suites & Celebrations</span>
        <h1 className="fw-bold">Private Party Theater Rooms</h1>
        <p className="text-muted">
          Choose your private theater size, customize decor themes, and enjoy complimentary celebration treats.
        </p>
      </div>

      <div className="row g-4 mb-5">
        {rooms.map((room) => (
          <div key={room.id} className="col-lg-4">
            <div className="pastel-card overflow-hidden h-100 d-flex flex-column">
              <img
                src={room.image}
                alt={room.name}
                className="w-100"
                style={{ height: '240px', objectFit: 'cover' }}
              />
              <div className="p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge-blush">{room.capacity}</span>
                  <span className="badge-sage">{room.defaultHours} Hours Slot</span>
                </div>
                <h3 className="fw-bold mb-1">{room.name}</h3>
                <div className="fs-4 fw-bold mb-2" style={{ color: 'var(--sage-dark)' }}>
                  ₹{room.basePrice} <span className="fs-6 fw-normal text-muted">base package</span>
                </div>
                <p className="small text-muted mb-3">{room.tagline}</p>

                <ul className="list-unstyled small mb-4">
                  {room.features.map((feat, i) => (
                    <li key={i} className="mb-2">✓ {feat}</li>
                  ))}
                </ul>

                <div className="mt-auto">
                  {!isAdmin && (
                    <button className="btn-sage w-100" onClick={() => onSelectRoom(room)}>
                      Customize & Book Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Celebration Packages */}
      <div className="text-center mb-4 pt-3">
        <span className="badge-blush mb-2 d-inline-block">Curated Add-On Bundles</span>
        <h2 className="fw-bold">Celebration Packages</h2>
      </div>

      <div className="row g-4">
        {packages.map((pkg) => (
          <div key={pkg.id} className="col-md-4">
            <div className="pastel-card p-4 h-100 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="badge-sage">{pkg.roomName}</span>
                <span className="fw-bold" style={{ color: 'var(--sage-dark)' }}>+₹{pkg.price}</span>
              </div>
              <h5 className="fw-bold mb-2">{pkg.title}</h5>
              <p className="small text-muted mb-3">{pkg.description}</p>
              <div className="d-flex flex-wrap gap-1 mt-auto">
                {pkg.includes.map((inc, idx) => (
                  <span key={idx} className="badge bg-light text-dark border">{inc}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomsPage;
