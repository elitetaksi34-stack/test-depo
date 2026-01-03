import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import DesktopLanding from './pages/DesktopLanding';

const DesktopRedirect: React.FC = () => {
  return (
    <DesktopLanding />
  );
};

const MobileWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDesktop, setIsDesktop] = useState(false);

  // Check if user is on desktop to redirect
  useEffect(() => {
    const checkDevice = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    // Check immediately on load
    checkDevice();

    // Add event listener for window resize
    window.addEventListener('resize', checkDevice);

    // Cleanup
    return () => {
      window.removeEventListener('resize', checkDevice);
    };
  }, []);

  if (isDesktop) {
    return <DesktopRedirect />;
  }

  return (
    <div className="bg-gray-100 min-h-screen w-full flex justify-center">
      {/* 
        This wrapper strictly limits width to simulate mobile on desktop
        as requested by the "desktop traffic blocking" concept.
        In a real scenario, you might completely block access with a guard logic,
        but for UX, centering a mobile view is often cleaner.
      */}
      <div className="w-full max-w-[480px] bg-gray-50 min-h-screen relative shadow-2xl border-x border-gray-200">
         {children}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <HashRouter>
        <Routes>
          <Route path="/desktop-landing" element={<DesktopLanding />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/" element={
            <MobileWrapper>
              <Home />
            </MobileWrapper>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </HelmetProvider>
  );
}