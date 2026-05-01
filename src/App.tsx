/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LasikPage from './pages/LasikPage';
import BookingPage from './pages/BookingPage';
import DoctorsPage from './pages/DoctorsPage';
import Navbar from './components/Navbar';
import WhatsAppFAB from './components/WhatsAppFAB';
import MobileCTABar from './components/MobileCTABar';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/lasik" element={<LasikPage />} />
            {/* Fallback for other services to point to home for now */}
            <Route path="/services/:id" element={<HomePage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
          </Routes>
        </main>
        <WhatsAppFAB />
        <MobileCTABar />
      </div>
    </Router>
  );
}
