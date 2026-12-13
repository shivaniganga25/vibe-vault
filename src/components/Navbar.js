import React from 'react';

const Navbar = ({ activePage, onNavigate, user, onLogout }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <nav className="navbar navbar-expand-lg navbar-pastel sticky-top py-3">
      <div className="container">
        <button
          className="navbar-brand btn btn-link text-decoration-none d-flex align-items-center gap-2 p-0"
          onClick={() => onNavigate('home')}
        >
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-3"
            style={{ width: '38px', height: '38px', backgroundColor: 'var(--sage-soft)', fontSize: '1.2rem' }}
          >
            🎬
          </span>
          <span className="brand-font fs-4 fw-bold" style={{ color: 'var(--text-charcoal)' }}>
            Vibe Vault
          </span>
        </button>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#vibeNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="vibeNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none ${activePage === 'home' ? 'fw-bold text-success' : 'text-dark'}`}
                onClick={() => onNavigate('home')}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none ${activePage === 'about' ? 'fw-bold text-success' : 'text-dark'}`}
                onClick={() => onNavigate('about')}
              >
                About Us
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none ${activePage === 'rooms' ? 'fw-bold text-success' : 'text-dark'}`}
                onClick={() => onNavigate('rooms')}
              >
                Suites & Packages
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none ${activePage === 'gallery' ? 'fw-bold text-success' : 'text-dark'}`}
                onClick={() => onNavigate('gallery')}
              >
                Decor Gallery
              </button>
            </li>
            {user && (
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link text-decoration-none ${activePage === 'dashboard' ? 'fw-bold text-success' : 'text-dark'}`}
                  onClick={() => onNavigate('dashboard')}
                >
                  {isAdmin ? 'Admin Control Panel' : 'My Bookings'}
                </button>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {user ? (
              <>
                <span className="badge-sage">
                  {isAdmin ? '🛡️ Hi, Admin' : `👋 Hi, ${user.name}`}
                </span>
                <button className="btn-outline-sage btn-sm" onClick={onLogout}>
                  Logout
                </button>
              </>
            ) : (
              <button className="btn-sage btn-sm" onClick={() => onNavigate('login')}>
                Login / My Bookings
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
