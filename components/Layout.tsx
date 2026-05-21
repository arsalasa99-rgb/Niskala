import React, { useState, useEffect } from 'react';
import { Menu, Home, Shield, Lock, Activity, Bot, Users, Search, AlertCircle, BookOpen } from 'lucide-react';
import { View } from '../types';

export const Layout: React.FC<{
  children: React.ReactNode;
  currentView: View;
  setCurrentView: (view: View) => void;
}> = ({ children, currentView, setCurrentView }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { icon: Home, label: 'Beranda', view: View.HOME },
    { icon: Lock, label: 'Brankas Bukti', view: View.BRANKAS_BUKTI },
    { icon: Activity, label: 'Status Perangkat', view: View.PEMANTAUAN_PERANGKAT },
    { icon: Bot, label: 'Asisten Hukum AI', view: View.ASISTEN_HUKUM },
    { icon: Shield, label: 'Jaringan SOS', view: View.JARINGAN_SOS },
    { icon: Users, label: 'Ruang Pemulihan', view: View.RUANG_PEMULIHAN },
    { icon: BookOpen, label: 'Perpustakaan Edukasi', view: View.EDUKASI },
  ];

  const handleNavClick = (view: View) => {
    setCurrentView(view);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex text-slate-900">
      {/* Drawer Overlay for Mobile */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] transition-opacity duration-300 md:hidden"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Sidebar (Fixed on Desktop, Drawer on Mobile) */}
      <div 
        className={`fixed top-0 left-0 h-full w-[240px] glass-thick z-[70] transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] flex flex-col md:translate-x-0 ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 pt-8 flex flex-col items-center border-b border-slate-200/50 relative overflow-hidden">
          <img src="https://i.ibb.co.com/sv6MM0pT/Chat-GPT-Image-21-Mei-2026-19-46-51-removebg-preview.png" alt="Niskala Logo" className="w-[88px] h-[88px] object-contain mb-3 drop-shadow-md" />
          <h2 className="text-[28px] font-bold tracking-tight mb-1 text-slate-900">Niskala</h2>
          <p className="text-[11px] text-slate-500 font-medium text-center uppercase tracking-widest">Tak Terlihat, Tak Terbantahkan</p>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1 no-scrollbar">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(item.view)}
              className={`w-full flex items-center px-4 h-[44px] gap-3 text-left transition-all rounded-xl ${
                currentView === item.view 
                  ? 'bg-primary-main/10 text-primary-main font-bold'
                  : 'text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
              }`}
            >
              <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${currentView === item.view ? 'text-primary-main' : ''}`} strokeWidth={2} />
              <span className="font-medium text-[14px] truncate">{item.label}</span>
            </button>
          ))}
        </div>
        
        <div className="p-4 border-t border-slate-200/50 mt-auto bg-slate-50/50 backdrop-blur-md relative">
           <div className="flex items-center gap-2 text-[12px] text-slate-500 font-semibold opacity-80">
             <Lock className="w-[14px] h-[14px]" />
             <span>Secured by Blockchain</span>
           </div>
        </div>
      </div>

      {/* Mobile Top Nav (Hidden on Desktop) */}
      <nav className={`md:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] py-2 ${scrolled ? 'glass-thick' : 'bg-transparent'}`}>
        <div className="px-4 flex justify-between items-center h-[56px]">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="p-2 -ml-2 rounded-full hover:bg-slate-100/50 active:scale-95 transition-all text-slate-900"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 font-bold text-xl text-slate-900">
              <img src="https://i.ibb.co.com/sv6MM0pT/Chat-GPT-Image-21-Mei-2026-19-46-51-removebg-preview.png" alt="Logo" className="w-8 h-8 object-contain" /> Niskala
            </div>
          </div>
          <button 
              onClick={() => handleNavClick(View.JARINGAN_SOS)}
              className="p-2.5 rounded-full bg-red-100 text-red-600 hover:bg-red-200 border border-red-200 transition-all active:scale-90"
            >
              <AlertCircle className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 md:ml-[240px] pt-20 md:pt-6 pb-6 relative z-0">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div key={currentView} className="animate-fade-in origin-bottom">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};