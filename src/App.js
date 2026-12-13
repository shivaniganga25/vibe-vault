import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import RoomsPage from './components/RoomsPage';
import GalleryPage from './components/GalleryPage';
import BookingWizard from './components/BookingWizard';
import LoginPage from './components/LoginPage';
import CustomerDashboard from './components/CustomerDashboard';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import { INITIAL_ROOMS, INITIAL_PACKAGES, INITIAL_BOOKINGS } from './data/mockData';

const formatNameFromEmail = (email) => {
  const prefix = email.split('@')[0] || 'Guest';
  return prefix
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

function App() {
  const [activePage, setActivePage] = useState('home');
  const [user, setUser] = useState(null);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [packages, setPackages] = useState(INITIAL_PACKAGES);
  const [selectedRoom, setSelectedRoom] = useState(INITIAL_ROOMS[0]);
  const [pendingRoomAfterLogin, setPendingRoomAfterLogin] = useState(null);
  const [authNotice, setAuthNotice] = useState('');
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  const handleNavigate = (page) => {
    if (page === 'booking' && !user) {
      setPendingRoomAfterLogin(selectedRoom || rooms[0]);
      setAuthNotice('Please sign in to your account before booking a celebration suite.');
      setActivePage('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (page !== 'login') {
      setAuthNotice('');
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (email) => {
    const isAdmin = email.toLowerCase().includes('admin');
    const loggedInUser = {
      email,
      name: isAdmin ? 'Admin' : formatNameFromEmail(email),
      role: isAdmin ? 'admin' : 'customer'
    };
    setUser(loggedInUser);
    setAuthNotice('');

    if (!isAdmin && pendingRoomAfterLogin) {
      setSelectedRoom(pendingRoomAfterLogin);
      setPendingRoomAfterLogin(null);
      setActivePage('booking');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setPendingRoomAfterLogin(null);
    handleNavigate('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setPendingRoomAfterLogin(null);
    setAuthNotice('');
    handleNavigate('home');
  };

  const handleSelectRoom = (room) => {
    if (!user) {
      setPendingRoomAfterLogin(room || rooms[0]);
      setAuthNotice('Please log in first to book a private theater suite.');
      setActivePage('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (user?.role === 'admin') {
      handleNavigate('dashboard');
      return;
    }
    setSelectedRoom(room || rooms[0]);
    handleNavigate('booking');
  };

  const handleCompleteBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    if (!user) {
      setUser({
        email: newBooking.email,
        name: newBooking.customerName,
        role: 'customer'
      });
    }
  };

  // Admin CRUD: Rooms
  const handleAddRoom = (newRoom) => {
    setRooms((prev) => [...prev, newRoom]);
  };

  const handleUpdateRoom = (updatedRoom) => {
    setRooms((prev) => prev.map((r) => (r.id === updatedRoom.id ? updatedRoom : r)));
  };

  const handleDeleteRoom = (roomId) => {
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  // Admin CRUD: Packages
  const handleAddPackage = (newPkg) => {
    setPackages((prev) => [...prev, newPkg]);
  };

  const handleDeletePackage = (pkgId) => {
    setPackages((prev) => prev.filter((p) => p.id !== pkgId));
  };

  // Admin: Update Booking Status
  const handleUpdateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-grow-1">
        {activePage === 'home' && (
          <HomePage
            rooms={rooms}
            user={user}
            onNavigate={handleNavigate}
            onSelectRoom={handleSelectRoom}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            rooms={rooms}
            user={user}
            onNavigate={handleNavigate}
            onSelectRoom={handleSelectRoom}
          />
        )}

        {activePage === 'rooms' && (
          <RoomsPage
            rooms={rooms}
            packages={packages}
            user={user}
            onSelectRoom={handleSelectRoom}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryPage
            rooms={rooms}
            user={user}
            onSelectRoom={handleSelectRoom}
          />
        )}

        {activePage === 'booking' && user && (
          <BookingWizard
            room={selectedRoom || rooms[0]}
            user={user}
            onCompleteBooking={handleCompleteBooking}
            onCancel={() => handleNavigate(user ? 'dashboard' : 'home')}
          />
        )}

        {activePage === 'login' && (
          <LoginPage onLogin={handleLogin} noticeMessage={authNotice} />
        )}

        {activePage === 'dashboard' && user?.role === 'customer' && (
          <CustomerDashboard
            user={user}
            bookings={bookings}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'dashboard' && user?.role === 'admin' && (
          <AdminDashboard
            rooms={rooms}
            packages={packages}
            bookings={bookings}
            onAddRoom={handleAddRoom}
            onUpdateRoom={handleUpdateRoom}
            onDeleteRoom={handleDeleteRoom}
            onAddPackage={handleAddPackage}
            onDeletePackage={handleDeletePackage}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}
      </main>

      <Footer
        rooms={rooms}
        user={user}
        onNavigate={handleNavigate}
        onSelectRoom={handleSelectRoom}
      />
    </div>
  );
}

export default App;
