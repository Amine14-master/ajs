import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsSidebarOpen(true);
      else setIsSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [location.pathname]);

  // Listen for modal toggle events to automatically hide/restore sidebar
  useEffect(() => {
    const handleHideSidebar = () => {
      setIsSidebarOpen(false);
    };

    const handleRestoreSidebar = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      }
    };

    window.addEventListener('ajs:hide-sidebar', handleHideSidebar);
    window.addEventListener('ajs:restore-sidebar', handleRestoreSidebar);

    return () => {
      window.removeEventListener('ajs:hide-sidebar', handleHideSidebar);
      window.removeEventListener('ajs:restore-sidebar', handleRestoreSidebar);
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-bg-main text-text-main font-sans selection:bg-primary-500/30 selection:text-primary-300 relative overflow-hidden">
      {/* Drifting gradient mesh background */}
      <div className="bg-mesh absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply"></div>
      
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <main className={cn("flex-1 z-10 overflow-x-hidden overflow-y-auto w-full transition-all duration-300", isSidebarOpen ? "lg:ml-64" : "")}>
        {/* Header */}
        <div className={cn("p-4 border-b border-border-subtle bg-white/50 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between", isSidebarOpen ? "lg:hidden" : "")}>
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="AJS Logo" className="h-8 w-auto" />
            <span className="font-extrabold text-lg text-slate-800">Admin</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-slate-600 hover:text-primary-500 hover:bg-primary-50"
          >
            <Menu size={24} />
          </button>
        </div>

        <div className="p-4 sm:p-8 lg:p-10 w-full mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
