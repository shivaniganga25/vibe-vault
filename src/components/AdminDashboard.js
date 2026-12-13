import React, { useState } from 'react';
import { ROOM_1_IMAGE } from '../data/mockData';

const AdminDashboard = ({
  rooms,
  packages,
  bookings,
  onAddRoom,
  onUpdateRoom,
  onDeleteRoom,
  onAddPackage,
  onDeletePackage,
  onUpdateBookingStatus
}) => {
  const [activeTab, setActiveTab] = useState('bookings');

  // Room form state
  const [editingRoomId, setEditingRoomId] = useState(null);
  const [roomForm, setRoomForm] = useState({
    name: '',
    capacity: '',
    basePrice: 1499,
    defaultHours: 3,
    tagline: '',
    freeSmoke: false,
    freeDrinks: 2
  });

  // Package form state
  const [pkgForm, setPkgForm] = useState({
    title: '',
    roomName: rooms[0]?.name || 'The Cozy Corner',
    price: 599,
    description: ''
  });

  const totalRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const handleRoomSubmit = (e) => {
    e.preventDefault();
    if (!roomForm.name) return;

    if (editingRoomId) {
      const existing = rooms.find((r) => r.id === editingRoomId);
      onUpdateRoom({
        ...existing,
        ...roomForm,
        basePrice: Number(roomForm.basePrice),
        defaultHours: Number(roomForm.defaultHours),
        freeDrinks: Number(roomForm.freeDrinks)
      });
      setEditingRoomId(null);
    } else {
      onAddRoom({
        id: `room-${Date.now()}`,
        ...roomForm,
        basePrice: Number(roomForm.basePrice),
        defaultHours: Number(roomForm.defaultHours),
        freeDrinks: Number(roomForm.freeDrinks),
        image: ROOM_1_IMAGE,
        freeCake: true,
        features: [
          'Ultra-HD 4K Laser Projector & Surround Audio',
          'Complimentary Celebration Cake',
          `${roomForm.freeDrinks} Complimentary Welcome Mocktails`,
          roomForm.freeSmoke ? 'FREE Smoke Entry Included' : 'Custom Pastel Backdrop'
        ]
      });
    }

    setRoomForm({
      name: '',
      capacity: '',
      basePrice: 1499,
      defaultHours: 3,
      tagline: '',
      freeSmoke: false,
      freeDrinks: 2
    });
  };

  const handleEditRoomClick = (room) => {
    setEditingRoomId(room.id);
    setRoomForm({
      name: room.name,
      capacity: room.capacity,
      basePrice: room.basePrice,
      defaultHours: room.defaultHours,
      tagline: room.tagline,
      freeSmoke: room.freeSmoke,
      freeDrinks: room.freeDrinks
    });
  };

  const handlePkgSubmit = (e) => {
    e.preventDefault();
    if (!pkgForm.title) return;
    onAddPackage({
      id: `pkg-${Date.now()}`,
      ...pkgForm,
      price: Number(pkgForm.price),
      includes: ['Pastel Balloon Decor', 'Complimentary Cake', 'Welcome Mocktails']
    });
    setPkgForm({
      title: '',
      roomName: rooms[0]?.name || 'The Cozy Corner',
      price: 599,
      description: ''
    });
  };

  return (
    <div className="container py-4 fade-in-up">
      <div className="mb-4">
        <span className="badge-blush mb-2 d-inline-block">🛡️ Administrator Workspace</span>
        <h2 className="fw-bold">Vibe Vault Management Console</h2>
      </div>

      {/* Top Summary Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <div className="pastel-card p-3">
            <div className="small text-muted">Active Theater Rooms</div>
            <div className="fs-3 fw-bold">{rooms.length}</div>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="pastel-card p-3">
            <div className="small text-muted">Total Bookings</div>
            <div className="fs-3 fw-bold">{bookings.length}</div>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="pastel-card p-3">
            <div className="small text-muted">Celebration Packages</div>
            <div className="fs-3 fw-bold">{packages.length}</div>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="pastel-card p-3">
            <div className="small text-muted">Total Collected Payments</div>
            <div className="fs-3 fw-bold" style={{ color: 'var(--sage-dark)' }}>₹{totalRevenue}</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {[
          { id: 'bookings', label: '📅 Customer Bookings & Status' },
          { id: 'rooms', label: '🎬 Manage Rooms (Add/Edit/Delete)' },
          { id: 'packages', label: '🎁 Manage Packages' },
          { id: 'payments', label: '💳 View Payments' }
        ].map((tab) => (
          <button
            key={tab.id}
            className={`admin-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Bookings */}
      {activeTab === 'bookings' && (
        <div className="pastel-card p-4">
          <h5 className="fw-bold mb-3">All Customer Reservations</h5>
          {bookings.length === 0 ? (
            <p className="text-muted mb-0">No customer bookings yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr className="small text-muted">
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Suite</th>
                    <th>Date & Slot</th>
                    <th>Perks</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="fw-bold">{b.id}</td>
                      <td>
                        <div>{b.customerName}</div>
                        <div className="small text-muted">{b.email}</div>
                      </td>
                      <td>{b.roomName}</td>
                      <td>
                        <div>{b.date}</div>
                        <div className="small text-muted">{b.slot}</div>
                      </td>
                      <td className="small">
                        {b.theme} • {b.smokeEffect}
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm"
                          style={{ width: '140px' }}
                          value={b.status}
                          onChange={(e) => onUpdateBookingStatus(b.id, e.target.value)}
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Manage Rooms */}
      {activeTab === 'rooms' && (
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="pastel-card p-4">
              <h5 className="fw-bold mb-3">{editingRoomId ? 'Edit Theater Room' : 'Add New Theater Room'}</h5>
              <form onSubmit={handleRoomSubmit}>
                <div className="mb-2">
                  <label className="form-label small fw-semibold">Room Name</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="e.g., The Velvet Suite"
                    value={roomForm.name}
                    onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                    required
                  />
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Guest Capacity</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="e.g., 4 - 8 Guests"
                      value={roomForm.capacity}
                      onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Base Price (₹)</label>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={roomForm.basePrice}
                      onChange={(e) => setRoomForm({ ...roomForm, basePrice: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Free Welcome Drinks</label>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={roomForm.freeDrinks}
                      onChange={(e) => setRoomForm({ ...roomForm, freeDrinks: e.target.value })}
                    />
                  </div>
                  <div className="col-6 d-flex align-items-end">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={roomForm.freeSmoke}
                        onChange={(e) => setRoomForm({ ...roomForm, freeSmoke: e.target.checked })}
                      />
                      <label className="form-check-label small">Free Smoke Entry</label>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Tagline</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows="2"
                    value={roomForm.tagline}
                    onChange={(e) => setRoomForm({ ...roomForm, tagline: e.target.value })}
                  />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn-sage btn-sm">
                    {editingRoomId ? 'Update Room' : '+ Add Room'}
                  </button>
                  {editingRoomId && (
                    <button
                      type="button"
                      className="btn-outline-sage btn-sm"
                      onClick={() => {
                        setEditingRoomId(null);
                        setRoomForm({ name: '', capacity: '', basePrice: 1499, defaultHours: 3, tagline: '', freeSmoke: false, freeDrinks: 2 });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {rooms.map((room) => (
                <div key={room.id} className="col-12">
                  <div className="pastel-card p-3 d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="fw-bold mb-1">{room.name} <span className="badge-sage ms-2">{room.capacity}</span></h6>
                      <div className="small text-muted">₹{room.basePrice} • {room.freeDrinks} Free Drinks • {room.freeSmoke ? 'Free Smoke' : 'Paid Smoke'}</div>
                    </div>
                    <div className="d-flex gap-2">
                      <button className="btn-outline-sage btn-sm" onClick={() => handleEditRoomClick(room)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm rounded-pill" onClick={() => onDeleteRoom(room.id)}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Manage Packages */}
      {activeTab === 'packages' && (
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="pastel-card p-4">
              <h5 className="fw-bold mb-3">Create Celebration Package</h5>
              <form onSubmit={handlePkgSubmit}>
                <div className="mb-2">
                  <label className="form-label small fw-semibold">Package Title</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="e.g., Anniversary Rose Package"
                    value={pkgForm.title}
                    onChange={(e) => setPkgForm({ ...pkgForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-7">
                    <label className="form-label small fw-semibold">Applicable Room</label>
                    <select
                      className="form-select form-select-sm"
                      value={pkgForm.roomName}
                      onChange={(e) => setPkgForm({ ...pkgForm, roomName: e.target.value })}
                    >
                      {rooms.map((r) => (
                        <option key={r.id} value={r.name}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-5">
                    <label className="form-label small fw-semibold">Add-on Price (₹)</label>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={pkgForm.price}
                      onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows="2"
                    value={pkgForm.description}
                    onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-sage btn-sm">+ Create Package</button>
              </form>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {packages.map((pkg) => (
                <div key={pkg.id} className="col-12">
                  <div className="pastel-card p-3 d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="fw-bold mb-1">{pkg.title} <span className="badge-blush ms-2">+₹{pkg.price}</span></h6>
                      <div className="small text-muted">{pkg.roomName} • {pkg.description}</div>
                    </div>
                    <button className="btn btn-outline-danger btn-sm rounded-pill" onClick={() => onDeletePackage(pkg.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: View Payments */}
      {activeTab === 'payments' && (
        <div className="pastel-card p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Payment Transactions Ledger</h5>
            <span className="badge-sage">Total Revenue: ₹{totalRevenue}</span>
          </div>
          {bookings.length === 0 ? (
            <p className="text-muted mb-0">No payment transactions recorded yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr className="small text-muted">
                    <th>Transaction ID</th>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Suite</th>
                    <th>Method</th>
                    <th>Amount</th>
                    <th>Payment Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="fw-semibold">{b.transactionId}</td>
                      <td>{b.id}</td>
                      <td>{b.customerName}</td>
                      <td>{b.roomName}</td>
                      <td>{b.paymentMethod}</td>
                      <td className="fw-bold" style={{ color: 'var(--sage-dark)' }}>₹{b.totalAmount}</td>
                      <td>
                        <span className={b.status === 'Cancelled' ? 'badge-blush' : 'badge-sage'}>
                          {b.status === 'Cancelled' ? 'Refund Initiated' : 'Paid'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
