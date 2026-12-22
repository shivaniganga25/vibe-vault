import React, { useState, useEffect } from 'react';
import { DECOR_THEMES } from '../data/mockData';

const START_TIMES = ['10:00 AM', '01:30 PM', '05:00 PM', '08:30 PM'];

const formatEndTime = (startTimeStr, durationHours) => {
  const [timePart, period] = startTimeStr.split(' ');
  let [hours, minutes] = timePart.split(':').map(Number);

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  const endTotalMinutes = (hours + durationHours) * 60 + minutes;
  const endHours24 = Math.floor(endTotalMinutes / 60) % 24;
  const endMinutes = endTotalMinutes % 60;

  const endPeriod = endHours24 >= 12 ? 'PM' : 'AM';
  let endHours12 = endHours24 % 12;
  if (endHours12 === 0) endHours12 = 12;

  const paddedHours = String(endHours12).padStart(2, '0');
  const paddedMinutes = String(endMinutes).padStart(2, '0');

  return `${paddedHours}:${paddedMinutes} ${endPeriod}`;
};

const BookingWizard = ({ room, user, onCompleteBooking, onCancel }) => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('2026-12-25');
  const [duration, setDuration] = useState(room?.defaultHours || 3);
  const [startTime, setStartTime] = useState(START_TIMES[2]);
  const [themeId, setThemeId] = useState(DECOR_THEMES[0].id);
  const [cakeChoice, setCakeChoice] = useState('Complimentary 500g Truffle Cake (Free)');
  const [addSmoke, setAddSmoke] = useState(room?.freeSmoke || false);
  const [extraDrinks, setExtraDrinks] = useState(0);

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [specialNote, setSpecialNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const dynamicSlots = START_TIMES.map(
    (start) => `${start} – ${formatEndTime(start, duration)}`
  );
  const activeSlot = `${startTime} – ${formatEndTime(startTime, duration)}`;

  useEffect(() => {
    setAddSmoke(room?.freeSmoke || false);
  }, [room]);

  const selectedTheme = DECOR_THEMES.find((t) => t.id === themeId) || DECOR_THEMES[0];
  const basePrice = room?.basePrice || 1499;
  const extraHourCharge = Math.max(0, duration - (room?.defaultHours || 3)) * 400;
  const themeCharge = selectedTheme.price;
  const cakeCharge = cakeChoice.includes('Upgrade') ? 499 : 0;
  const smokeCharge = !room?.freeSmoke && addSmoke ? 350 : 0;
  const drinksCharge = extraDrinks * 99;
  const totalAmount = basePrice + extraHourCharge + themeCharge + cakeCharge + smokeCharge + drinksCharge;

    const handleStep3Next = (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      setPhoneError("Phone number shouldn't be empty");
      return;
    }
    if (phone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit phone number');
      return;
    }
    setPhoneError('');
    setStep(4);
  };


  const handleConfirm = () => {
    const newBooking = {
      id: `VV-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName || 'Guest User',
      email: email || 'guest@vibevault.com',
      phone: phone.trim(),
      roomId: room.id,
      roomName: room.name,
      date,
      slot: activeSlot,
      duration,
      theme: selectedTheme.name,
      cake: cakeChoice,
      smokeEffect: room.freeSmoke ? 'Included Free' : addSmoke ? 'Added (+₹350)' : 'None',
      drinks: `${room.freeDrinks} Free + ${extraDrinks} Extra Mocktails`,
      specialNote,
      paymentMethod,
      totalAmount,
      status: 'Confirmed',
      transactionId: `TXN${Math.floor(100000 + Math.random() * 900000)}`
    };
    setConfirmedBooking(newBooking);
    onCompleteBooking(newBooking);
  };

  if (!user) {
    return (
      <div className="container py-5 fade-in-up">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="pastel-card p-4 p-md-5 text-center shadow-sm">
              <div className="fs-1 mb-2">🔒</div>
              <h3 className="fw-bold mb-2">Login Required to Book</h3>
              <p className="text-muted mb-4">
                Please sign in to your account before reserving a private theater suite.
              </p>
              <button className="btn-sage px-4 py-2" onClick={onCancel}>
                Go to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (confirmedBooking) {
    return (
      <div className="container py-5 fade-in-up">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="pastel-card p-4 p-md-5 text-center shadow-sm">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                style={{ width: '72px', height: '72px', backgroundColor: 'var(--sage-soft)', fontSize: '2rem' }}
              >
                ✅
              </div>
              <span className="badge-sage mb-2 d-inline-block">Booking ID: {confirmedBooking.id}</span>
              <h2 className="fw-bold mb-2">Booking Has Confirmed!</h2>
              <p className="text-muted mb-4">
                Your booking at <strong>Vibe Vault</strong> ({confirmedBooking.roomName}) has been confirmed for <strong>{confirmedBooking.date}</strong> ({confirmedBooking.slot}).
              </p>

              <div className="p-3 rounded-3 text-start mb-4" style={{ backgroundColor: 'var(--bg-cream)' }}>
                <div className="small text-muted mb-1">Summary</div>
                <div className="fw-bold">{confirmedBooking.roomName} • {confirmedBooking.theme}</div>
                <div className="small mt-1">
                  Total Paid: <strong>₹{confirmedBooking.totalAmount}</strong> via {confirmedBooking.paymentMethod}
                </div>
              </div>

              <button className="btn-sage px-4 py-2" onClick={onCancel}>
                View My Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4 fade-in-up">
      <div className="row g-4">
        {/* Left Stepper Sidebar */}
        <div className="col-lg-4">
          <div className="stepper-sidebar p-4 h-100">
            <h5 className="fw-bold mb-1">{room.name}</h5>
            <p className="small text-muted mb-4">{room.capacity}</p>

            {[
              { num: 1, label: 'Date & Time Slot' },
              { num: 2, label: 'Decor, Cake & Add-ons' },
              { num: 3, label: 'Guest Information' },
              { num: 4, label: 'Payment & Confirm' }
            ].map((s) => (
              <div
                key={s.num}
                className={`d-flex align-items-center gap-3 p-2 rounded-3 mb-2 ${step === s.num ? 'bg-white shadow-sm' : ''}`}
              >
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-circle fw-bold small"
                  style={{
                    width: '28px',
                    height: '28px',
                    backgroundColor: step >= s.num ? 'var(--sage-primary)' : '#e2e8e2',
                    color: step >= s.num ? '#fff' : '#555'
                  }}
                >
                  {step > s.num ? '✓' : s.num}
                </span>
                <span className={`small ${step === s.num ? 'fw-bold' : 'text-muted'}`}>{s.label}</span>
              </div>
            ))}

            <hr className="my-4" />
            <div className="small text-muted mb-1">Live Total</div>
            <div className="fs-3 fw-bold" style={{ color: 'var(--sage-dark)' }}>₹{totalAmount}</div>
            <button className="btn-outline-sage w-100 mt-3 btn-sm" onClick={onCancel}>
              ← Cancel Booking
            </button>
          </div>
        </div>

        {/* Right Form Area */}
        <div className="col-lg-8">
          <div className="pastel-card p-4 p-md-5">
            {step === 1 && (
              <div>
                <h4 className="fw-bold mb-4">1. Select Date, Duration & Time Slot</h4>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Celebration Date</label>
                    <input
                      type="date"
                      className="form-control rounded-3"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Duration (Hours)</label>
                    <select
                      className="form-select rounded-3"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                    >
                      <option value={2}>2 Hours (Standard)</option>
                      <option value={3}>3 Hours (Recommended)</option>
                      <option value={4}>4 Hours (+₹400)</option>
                      <option value={5}>5 Hours (+₹800)</option>
                    </select>
                  </div>
                </div>

                <label className="form-label fw-semibold small mb-2">
                  Choose Available Time Slot ({duration} Hours)
                </label>
                <div className="row g-2 mb-4">
                  {START_TIMES.map((st, idx) => {
                    const label = dynamicSlots[idx];
                    return (
                      <div key={st} className="col-md-6">
                        <div
                          className={`slot-pill text-center ${startTime === st ? 'active' : ''}`}
                          onClick={() => setStartTime(st)}
                        >
                          🕒 {label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="text-end">
                  <button className="btn-sage px-4" onClick={() => setStep(2)}>
                    Next: Decor & Add-ons →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h4 className="fw-bold mb-4">2. Customize Decor, Cake & Drinks</h4>

                <label className="form-label fw-semibold small">Decoration Theme</label>
                <div className="row g-3 mb-3">
                  {DECOR_THEMES.map((t) => (
                    <div key={t.id} className="col-md-4">
                      <div
                        className={`slot-pill h-100 ${themeId === t.id ? 'active' : ''}`}
                        onClick={() => setThemeId(t.id)}
                      >
                        <div className="fw-bold small">{t.name}</div>
                        <div className="small text-muted mt-1">{t.price === 0 ? 'Complimentary' : `+₹${t.price}`}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-4 p-2 rounded-3 border" style={{ backgroundColor: 'var(--bg-cream)' }}>
                  <div className="row align-items-center g-3">
                    <div className="col-4 col-sm-3">
                      <img
                        src={selectedTheme.image}
                        alt={selectedTheme.name}
                        className="img-fluid rounded-3"
                        style={{ height: '75px', width: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="col-8 col-sm-9">
                      <div className="fw-bold small">{selectedTheme.name}</div>
                      <div className="small text-muted">{selectedTheme.description}</div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold small">Celebration Cake Selection</label>
                  <select
                    className="form-select rounded-3"
                    value={cakeChoice}
                    onChange={(e) => setCakeChoice(e.target.value)}
                  >
                    <option value="Complimentary 500g Truffle Cake (Free)">🎂 Complimentary 500g Truffle Cake (Included Free)</option>
                    <option value="Complimentary 500g Red Velvet Cake (Free)">🍰 Complimentary 500g Red Velvet Cake (Included Free)</option>
                    <option value="Upgrade: 1.5kg Designer Pinata Cake (+₹499)">✨ Upgrade: 1.5kg Designer Pinata Cake (+₹499)</option>
                  </select>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="p-3 rounded-3 border h-100">
                      <div className="fw-bold small mb-1">🌫️ Dramatic Smoke Entry</div>
                      {room.freeSmoke ? (
                        <span className="badge-sage">Included Free in {room.name}!</span>
                      ) : (
                        <div className="form-check form-switch mt-2">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={addSmoke}
                            onChange={(e) => setAddSmoke(e.target.checked)}
                          />
                          <label className="form-check-label small">Add Fog Entry (+₹350)</label>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 rounded-3 border h-100">
                      <div className="fw-bold small mb-1">🍹 Welcome Drinks ({room.freeDrinks} Free)</div>
                      <div className="d-flex align-items-center gap-2 mt-2">
                        <span className="small text-muted">Extra Mocktails (₹99 ea):</span>
                        <input
                          type="number"
                          min="0"
                          max="20"
                          className="form-control form-control-sm"
                          style={{ width: '70px' }}
                          value={extraDrinks}
                          onChange={(e) => setExtraDrinks(Math.max(0, Number(e.target.value)))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn-outline-sage" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-sage px-4" onClick={() => setStep(3)}>Next: Guest Details →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleStep3Next}>
                <h4 className="fw-bold mb-4">3. Guest Details</h4>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Full Name *</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Email Address *</label>
                    <input
                      type="email"
                      className="form-control rounded-3"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                                    <div className="col-md-6">
                    <label className="form-label fw-semibold small">WhatsApp Number *</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      className={`form-control rounded-3 ${phoneError ? 'is-invalid' : ''}`}
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(digitsOnly);
                        if (digitsOnly.length === 10) setPhoneError('');
                      }}
                    />
                    {phoneError && (
                      <div className="text-danger small mt-1 fw-semibold">
                        ⚠️ {phoneError}
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Neon Sign / Cake Message</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      placeholder="e.g., Happy Birthday Aarav!"
                      value={specialNote}
                      onChange={(e) => setSpecialNote(e.target.value)}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between">
                  <button type="button" className="btn-outline-sage" onClick={() => setStep(2)}>← Back</button>
                  <button type="submit" className="btn-sage px-4">Proceed to Payment →</button>
                </div>
              </form>
            )}

            {step === 4 && (
              <div>
                <h4 className="fw-bold mb-4">4. Review & Complete Payment</h4>

                <div className="p-3 rounded-3 mb-4" style={{ backgroundColor: 'var(--bg-cream)' }}>
                  <div className="d-flex justify-content-between small mb-1">
                    <span>{room.name} ({duration} hrs)</span>
                    <span>₹{basePrice + extraHourCharge}</span>
                  </div>
                  <div className="d-flex justify-content-between small mb-1">
                    <span>Decor: {selectedTheme.name}</span>
                    <span>{themeCharge === 0 ? 'FREE' : `₹${themeCharge}`}</span>
                  </div>
                  <div className="d-flex justify-content-between small mb-1">
                    <span>Cake & Perks</span>
                    <span>{cakeCharge + smokeCharge + drinksCharge === 0 ? 'FREE' : `₹${cakeCharge + smokeCharge + drinksCharge}`}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-bold">
                    <span>Total Payable</span>
                    <span style={{ color: 'var(--sage-dark)' }}>₹{totalAmount}</span>
                  </div>
                </div>

                <label className="form-label fw-semibold small">Select Payment Method</label>
                <div className="row g-2 mb-4">
                  {['UPI / QR', 'Credit / Debit Card', 'Net Banking'].map((method) => (
                    <div key={method} className="col-md-4">
                      <div
                        className={`slot-pill text-center ${paymentMethod === method ? 'active' : ''}`}
                        onClick={() => setPaymentMethod(method)}
                      >
                        {method}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn-outline-sage" onClick={() => setStep(3)}>← Back</button>
                  <button className="btn-sage px-4" onClick={handleConfirm}>
                    Pay ₹{totalAmount} & Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingWizard;
