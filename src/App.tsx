import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      {currentPage === 'home' ? (
        <LandingPage />
      ) : (
        <AdminDashboard />
      )}

      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;