import React, { useState, useEffect } from 'react';
import { X, ShieldAlert, Phone, MapPin, BookOpen, Info, ChevronRight } from 'lucide-react';

export const EmergencyScreen: React.FC<{ onClose: () => void, isSafeMode: boolean }> = ({ onClose, isSafeMode }) => {
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  
  useEffect(() => {
    let timer: any;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      window.location.href = "tel:129";
      setCountdown(null);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleCall = () => {
    setCountdown(3);
  };

  const handleCancel = () => {
    setCountdown(null);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-hidden animate-fade-in font-sans">
      
      {/* 1. BACKGROUND ATMOSPHERE */}
      {/* Base Cream */}
      <div className="absolute inset-0 bg-[#FFF7F0]" />
      
      {/* Soft Red Ambient Light (Behind the card) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-red-500/15 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

      {/* 2. HEADER (Minimal & Floating) */}
      <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-center">
        {/* Status Indicator (Subtle) */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/40 backdrop-blur-md rounded-full border border-white/20 shadow-sm">
            <span className={`w-1.5 h-1.5 rounded-full ${isSafeMode ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
            <span className="text-[10px] font-bold text-text-secondary tracking-widest uppercase opacity-70">
                {isSafeMode ? 'Secure Mode' : 'Live System'}
            </span>
        </div>
        
        {/* Close Button */}
        <button 
            onClick={onClose} 
            className="w-10 h-10 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-sm active:scale-90 transition-transform text-text-secondary hover:bg-white/60"
        >
          <X size={20} />
        </button>
      </div>
      
      {/* 3. MAIN GLASS CARD (The Hero) */}
      <div className="relative z-10 w-full max-w-[380px] perspective-1000">
          <div className="bg-white/70 backdrop-blur-2xl rounded-[40px] border border-white/60 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] p-8 flex flex-col items-center text-center overflow-hidden transition-all duration-300 relative group">
            
            {/* Top Gloss Reflection */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />

            {/* A. Icon Identity */}
            <div className="relative mb-6 mt-2">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-50 to-white flex items-center justify-center border border-red-100/50 shadow-inner">
                    <ShieldAlert className="w-7 h-7 text-red-500" strokeWidth={2} />
                </div>
            </div>

            {/* B. Typography */}
            <h2 className="relative text-2xl font-extrabold text-[#1F1A1C] mb-3 tracking-tight leading-tight">
                {isSafeMode ? 'Bantuan Umum' : 'Darurat Merariq Kodeq'}
            </h2>
            <p className="relative text-sm text-[#5A4B52] font-medium leading-relaxed mb-10 max-w-[280px]">
                {isSafeMode 
                    ? 'Hubungkan ke pusat bantuan.'
                    : 'Sambungkan langsung ke layanan SAPA 129 untuk perlindungan anak.'}
            </p>

            {/* C. THE BIG ACTION BUTTON (Super Pill) */}
            <div className="w-full relative mb-6">
                {countdown !== null ? (
                    // COUNTDOWN STATE
                    <div className="w-full h-[72px] rounded-[24px] bg-gray-50 border border-gray-200 flex items-center justify-between px-2 animate-scale-in">
                        <div className="flex flex-col items-start pl-4">
                            <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Menghubungkan</span>
                            <span className="text-2xl font-mono font-black text-red-600 leading-none">{countdown}</span>
                        </div>
                        <button 
                            onClick={handleCancel}
                            className="h-[56px] px-6 rounded-[18px] bg-white border border-gray-200 text-gray-600 font-bold text-sm shadow-sm active:scale-95 transition-all"
                        >
                            Batalkan
                        </button>
                    </div>
                ) : (
                    // IDLE STATE (BIG BUTTON)
                    <button 
                        onClick={handleCall}
                        className="w-full h-[72px] rounded-[24px] bg-gradient-to-r from-[#E11D48] to-[#F43F5E] text-white shadow-[0_12px_30px_-8px_rgba(225,29,72,0.35)] active:scale-[0.97] transition-transform duration-200 flex items-center justify-center gap-4 relative overflow-hidden group tap-active"
                    >
                        {/* Inner Top Highlight for 3D feel */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/30" />
                        
                        {/* Icon Container */}
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                            <Phone className="w-5 h-5 text-white fill-white" />
                        </div>
                        
                        {/* Text */}
                        <span className="text-lg font-bold tracking-wide text-white drop-shadow-sm">
                            Hubungkan ke SAPA 129
                        </span>
                        
                        {/* Shine Animation */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                    </button>
                )}
            </div>

            {/* D. Secondary Actions (Glass Pills) */}
            {!countdown && (
                <div className="w-full grid grid-cols-2 gap-3">
                    <button 
                        className="h-12 rounded-[18px] bg-white/50 border border-white/60 flex items-center justify-center gap-2 text-sm font-semibold text-text-primary hover:bg-white transition-colors active:scale-[0.98] shadow-sm"
                    >
                        <MapPin size={16} className="text-red-500" />
                        <span>Kirim Lokasi</span>
                    </button>
                    <button 
                         onClick={() => setShowGuide(true)}
                        className="h-12 rounded-[18px] bg-white/50 border border-white/60 flex items-center justify-center gap-2 text-sm font-semibold text-text-primary hover:bg-white transition-colors active:scale-[0.98] shadow-sm"
                    >
                        <BookOpen size={16} className="text-blue-500" />
                        <span>Panduan Cepat</span>
                    </button>
                </div>
            )}
          </div>
      </div>

      {/* 4. GUIDE MODAL (Slide Up - Glassmorphism) */}
      {showGuide && (
          <div className="absolute inset-x-0 bottom-0 z-30 p-4 animate-slide-up">
              <div className="bg-white/90 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] border border-white/50">
                  <div className="flex justify-between items-center mb-5">
                      <h3 className="font-bold text-lg text-[#1F1A1C] flex items-center gap-2">
                          <Info size={20} className="text-blue-500 fill-blue-100"/> Langkah Aman
                      </h3>
                      <button onClick={() => setShowGuide(false)} className="p-1.5 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                          <X size={16} className="text-gray-500"/>
                      </button>
                  </div>
                  <ul className="space-y-4">
                      {[
                          "Cari tempat aman (rumah tokoh adat/agama).",
                          "Jangan menyetujui apapun di bawah tekanan.",
                          "Hubungi orang tua atau pendamping segera."
                      ].map((text, i) => (
                          <li key={i} className="flex gap-3 text-sm text-[#5A4B52] leading-relaxed items-start">
                              <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0 shadow-sm border border-blue-100">
                                  {i+1}
                              </span>
                              <span className="mt-0.5">{text}</span>
                          </li>
                      ))}
                  </ul>
                  <button onClick={() => setShowGuide(false)} className="w-full mt-6 py-3 bg-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-200 transition-colors">
                      Tutup Panduan
                  </button>
              </div>
          </div>
      )}

    </div>
  );
};