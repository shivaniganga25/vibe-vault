import React, { useState } from 'react';

const LoginPage = ({ onLogin, noticeMessage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    onLogin(email.trim());
  };

  return (
    <div className="container py-5 fade-in-up">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="pastel-card p-4 p-md-5 shadow-sm">
            {noticeMessage && (
              <div
                className="alert py-2 px-3 small mb-4 rounded-3"
                style={{
                  backgroundColor: 'var(--blush-soft)',
                  border: '1px solid var(--blush-accent)',
                  color: '#8C3F45'
                }}
              >
                🔒 {noticeMessage}
              </div>
            )}

            <div className="text-center mb-4">
              <span className="badge-sage mb-2 d-inline-block">🔐 Account Access</span>
              <h2 className="fw-bold">Welcome to Vibe Vault</h2>
              <p className="text-muted small">
                Sign in with your Gmail or Email to book suites, view bookings, or manage rooms.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Email / Gmail Address</label>
                <input
                  type="email"
                  className="form-control rounded-3"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold small">Password</label>
                <input
                  type="password"
                  className="form-control rounded-3"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-sage w-100 py-2">
                Sign In to Portal
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
