import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CredibilityCard from './components/CredibilityCard'; // <-- Import it here
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import FleetPage from './pages/FleetPage';
import BookingPage from './pages/BookingPage';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white">
      <Navbar />
      <HomePage />
      <CredibilityCard /> {/* <-- Render it here */}
      <AboutPage />
      <ServicesPage />
      <FleetPage />
      <BookingPage />
      <Footer />
    </div>
  );
}