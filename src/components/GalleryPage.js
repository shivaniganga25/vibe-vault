import React from 'react';
import { DECOR_THEMES } from '../data/mockData';

const GalleryPage = ({ rooms, user, onSelectRoom }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <div className="container py-4 fade-in-up">
      <div className="text-center mb-5">
        <span className="badge-blush mb-2 d-inline-block">Aesthetic Setups</span>
        <h1 className="fw-bold">Pastel Decor & Celebration Gallery</h1>
        <p className="text-muted">
          Preview our signature room styling, floral tables, and neon balloon backdrops.
        </p>
      </div>

      <div className="row g-4">
        {DECOR_THEMES.map((theme) => (
          <div key={theme.id} className="col-md-4">
            <div className="pastel-card overflow-hidden h-100 d-flex flex-column">
              <img
                src={theme.image}
                alt={theme.name}
                className="w-100"
                style={{ height: '250px', objectFit: 'cover' }}
              />
              <div className="p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge-sage">
                    {theme.price === 0 ? 'Complimentary' : `+₹${theme.price} Setup`}
                  </span>
                </div>
                <h5 className="fw-bold mb-2">{theme.name}</h5>
                <p className="small text-muted mb-4">{theme.description}</p>
                <div className="mt-auto">
                  {!isAdmin && (
                    <button
                      className="btn-outline-sage w-100"
                      onClick={() => onSelectRoom(rooms[0])}
                    >
                      Book With This Theme
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
