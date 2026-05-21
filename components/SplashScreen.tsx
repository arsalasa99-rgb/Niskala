import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Fingerprint, Lock, Link as LinkIcon } from 'lucide-react';

export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [authStatus, setAuthStatus] = useState<'idle' | 'authenticating' | 'success'>('idle');

  const handleUnlock = () => {
    if (authStatus !== 'idle') return;
    setAuthStatus('authenticating');
    
    // Simulate authentication process
    setTimeout(() => {
      setAuthStatus('success');
      // Wait a moment before completely closing splash
      setTimeout(() => {
        onComplete();
      }, 500); 
    }, 1500);
  };

  return (
      <motion.div 
        key="splash"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#ffffff_0%,_#f5f3ff_100%)] auth-bg-transition"
      >
        {/* Soft floating background orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              y: [0, -40, 0], 
              x: [0, 20, 0] 
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] md:w-[30vw] md:h-[30vw] rounded-full bg-[#E9D5FF] blur-[100px] opacity-40 mix-blend-multiply"
          />
          <motion.div 
            animate={{ 
              y: [0, 40, 0], 
              x: [0, -20, 0] 
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] rounded-full bg-[#FCE7F3] blur-[120px] opacity-40 mix-blend-multiply" 
          />
        </div>

        {/* Top Right Version Badge */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.6 }}
           className="absolute top-4 right-4 md:top-8 md:right-8 px-3 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-sm z-50 text-[10px] font-medium text-slate-500 uppercase tracking-wider"
        >
          v1.0 &middot; Secure
        </motion.div>

        <div className="flex flex-col items-center justify-center flex-1 w-full max-w-sm px-6">
          {/* Replaced Text & Shield with User's Logo */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`relative flex flex-col items-center justify-center mb-16 transition-transform duration-1000 ${authStatus === 'success' ? 'scale-110' : ''}`}
          >
            {/* Ambient Backing Glow to make it lively and wrap any rough edges softly */}
            <div className="absolute w-[160px] h-[160px] md:w-[200px] md:h-[200px] bg-primary-main/20 rounded-full blur-[40px] animate-pulse"></div>
            
            {/* Logo Image */}
            <img 
              src="https://i.ibb.co.com/sv6MM0pT/Chat-GPT-Image-21-Mei-2026-19-46-51-removebg-preview.png" 
              alt="Logo Inovasi" 
              className="w-48 h-48 md:w-56 md:h-56 object-contain relative z-10 drop-shadow-2xl"
              style={{ filter: "drop-shadow(0px 10px 20px rgba(233,75,138,0.2))" }}
            />
          </motion.div>

          {/* Auth System block */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className={`flex flex-col items-center transition-opacity duration-500 ${authStatus === 'success' ? 'opacity-0' : 'opacity-100'}`}
          >
            <div className="flex items-center gap-1.5 mb-6 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Sistem Aman &middot; Siap Diakses
            </div>

            {/* Fingerprint Button */}
            <button 
              onClick={handleUnlock}
              disabled={authStatus !== 'idle'}
              className="group relative flex flex-col items-center outline-none"
            >
              <div className="relative flex items-center justify-center w-[80px] h-[80px] mb-4">
                {/* Sonar Pulse Layer */}
                <div 
                  className={`absolute inset-0 rounded-full border border-primary-light/50 ${authStatus === 'authenticating' ? 'border-emerald-300' : ''}`} 
                  style={{ animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }}
                ></div>
                
                {/* Outer Glass Ring */}
                <div className={`absolute w-[80px] h-[80px] rounded-full backdrop-blur-md border ${
                  authStatus === 'authenticating' ? 'bg-emerald-50/40 border-emerald-200' : 'bg-white/30 border-white/70'
                } transition-colors duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.02)]`}></div>
                
                {/* Inner Glass Ring */}
                <div className={`absolute w-[64px] h-[64px] rounded-full backdrop-blur-xl border ${
                  authStatus === 'authenticating' ? 'bg-emerald-100/50 border-emerald-300 shadow-[0_4px_12px_rgba(52,211,153,0.15)]' : 'bg-white/60 border-white/90 shadow-[0_4px_12px_rgba(0,0,0,0.04)] group-hover:bg-white/80 group-active:scale-95'
                } flex items-center justify-center transition-all duration-300 z-10`}>
                   <Fingerprint className={`w-[28px] h-[28px] transition-colors duration-300 ${
                     authStatus === 'authenticating' ? 'text-emerald-500 scale-110' : 'text-primary-main group-hover:text-primary-dark group-hover:scale-105'
                   }`} strokeWidth={1.5} />
                </div>
              </div>

              {/* Status Text under button */}
              <div className="flex flex-col items-center h-10 transition-all duration-300 font-sans">
                {authStatus === 'authenticating' ? (
                  <span className="text-[12px] font-bold text-emerald-600 mt-2">Mengautentikasi...</span>
                ) : (
                  <>
                    <span className="text-[13px] font-bold text-slate-800 tracking-tight">Autentikasi Biometrik</span>
                    <span className="text-[11px] font-medium text-slate-500">Ketuk untuk mengakses platform</span>
                  </>
                )}
              </div>
            </button>
          </motion.div>
        </div>

        {/* Bottom Tech Features Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.8 }}
          className="absolute bottom-6 w-max mx-auto px-6 py-2.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex items-center gap-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest z-50"
        >
          <div className="flex items-center gap-1.5">
            <Lock className="w-3 h-3 text-slate-400" /> Enkripsi AES-256
          </div>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <div className="flex items-center gap-1.5">
            <LinkIcon className="w-3 h-3 text-slate-400" /> Blockchain Verified
          </div>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-slate-400" /> Zero Knowledge
          </div>
        </motion.div>

      </motion.div>
  );
};

