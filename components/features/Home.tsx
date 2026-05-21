import React from 'react';
import { View } from '../../types';
import { ScrollReveal } from '../Layout';
import { ShieldAlert, BookOpen, Users, ArrowRight, Sparkles } from 'lucide-react';
import { LOGO_URL } from '../../constants';
import { SafeModeHome } from './SafeModeHome';

interface HomeProps {
  onNavigate: (view: View) => void;
  isSafeMode: boolean;
  onToggleSafeMode: () => void;
}

export const HomeScreen: React.FC<HomeProps> = ({ onNavigate, isSafeMode, onToggleSafeMode }) => {
  
  // --- SWITCH TO SAFE MODE MODULE IF ACTIVE ---
  if (isSafeMode) {
    return <SafeModeHome onNavigate={onNavigate} onToggleSafeMode={onToggleSafeMode} />;
  }

  // --- REGULAR PADE.ID DASHBOARD ---
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-text-primary pb-12 -mt-4">
        
        {/* 1. ATMOSPHERE BACKGROUND (LIVELY BLOB ANIMATIONS) */}
        <div className="fixed inset-0 pointer-events-none z-0 bg-[#FAFAFA]">
             {/* Pink Fuchsia Blob Top */}
            <div className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-[#E94B8A]/20 rounded-full blur-[80px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
            {/* Soft Blue Blob Bottom */}
            <div className="absolute bottom-[-10%] left-[-20%] w-[90vw] h-[90vw] bg-[#AEC6CF]/30 rounded-full blur-[100px] mix-blend-multiply" />
            
            {/* Floating Shapes */}
            <div className="absolute top-[20%] left-[10%] w-24 h-24 bg-primary-light/40 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '6s' }} />
        </div>

        <div className="relative z-10 px-4 max-w-lg mx-auto flex flex-col gap-5">
            
            {/* 2. HERO SUPER CARD (IOS GLASS STYLE) */}
            <ScrollReveal>
                <div className="relative w-full bg-white/40 backdrop-blur-2xl rounded-[32px] border border-white/60 shadow-[0_20px_40px_-10px_rgba(233,75,138,0.15)] overflow-hidden p-6 sm:p-8 group">
                    
                    {/* Glossy Overlay */}
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/40 via-transparent to-transparent pointer-events-none" />

                    <div className="relative z-10">
                        {/* Header Text Group */}
                        <div className="mb-6">
                            <h2 className="text-xs font-bold text-[#C93670] tracking-widest uppercase mb-2 flex items-center gap-2">
                                <Sparkles size={12} className="fill-[#C93670]" /> 
                                Ruang Aman Sasak
                            </h2>
                            <h1 className="text-[2.5rem] leading-[1.05] font-extrabold text-[#1F1A1C] tracking-tight mb-3">
                                Pade berarti<br/>
                                <span className="text-[#E94B8A]">Sama</span> atau <span className="text-[#E94B8A]">Setara.</span>
                            </h1>
                            <p className="text-sm text-text-secondary/80 font-medium leading-relaxed max-w-[90%]">
                                Wujudkan masyarakat yang bebas dari kekerasan. Kami di sini untuk mendengar dan melindungimu.
                            </p>
                        </div>

                        {/* Action Buttons - Stacked/Grid for Mobile */}
                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={() => onNavigate(View.LAPOR_TEH)}
                                className="w-full h-14 bg-[#E94B8A] text-white rounded-full font-bold text-lg shadow-[0_8px_20px_-6px_rgba(233,75,138,0.5)] active:scale-[0.98] transition-all flex items-center justify-between px-2 pl-6 group relative overflow-hidden"
                            >
                                <span className="relative z-10">Lapor Teh</span>
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                                    <ArrowRight className="w-5 h-5" />
                                </div>
                                {/* Shine Effect */}
                                <div className="absolute top-0 -left-10 w-20 h-full bg-white/20 skew-x-12 blur-xl group-hover:translate-x-64 transition-transform duration-700" />
                            </button>
                            
                            <button 
                                onClick={() => onNavigate(View.BALE_EDUKASI)}
                                className="w-full h-14 bg-white/50 border border-white/60 text-[#C93670] rounded-full font-bold text-lg shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2 hover:bg-white/70"
                            >
                                <BookOpen className="w-5 h-5" />
                                <span>Mulai Belajar</span>
                            </button>
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* 3. BENTO GRID (SECONDARY FEATURES) */}
            <ScrollReveal delay={100} className="w-full">
                <div className="grid grid-cols-2 gap-4">
                    
                    {/* Emergency Widget - Red/Pink Tint */}
                    <button 
                        onClick={() => onNavigate(View.DARURAT)}
                        className="col-span-1 aspect-square bg-gradient-to-br from-[#FFF0F5] to-white/60 backdrop-blur-xl rounded-[28px] border border-white/60 p-5 flex flex-col justify-between items-start shadow-sm active:scale-[0.98] transition-all group relative overflow-hidden"
                    >
                        <div className="w-10 h-10 bg-red-100/80 rounded-full flex items-center justify-center text-red-600 mb-2 group-hover:scale-110 transition-transform">
                            <ShieldAlert size={20} className="fill-current" />
                        </div>
                        <div className="relative z-10 text-left">
                            <h3 className="font-bold text-lg text-red-900 leading-none mb-1">
                                Darurat
                            </h3>
                            <p className="text-[10px] font-bold text-red-400 uppercase tracking-wide">Bantuan Cepat</p>
                        </div>
                        {/* Decorative Circle */}
                        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-red-200/30 rounded-full blur-xl" />
                    </button>

                    {/* Forum Widget - Blue/Neutral Tint */}
                    <button 
                        onClick={() => onNavigate(View.FORUM)}
                        className="col-span-1 aspect-square bg-white/60 backdrop-blur-xl rounded-[28px] border border-white/60 p-5 flex flex-col justify-between items-start shadow-sm active:scale-[0.98] transition-all group text-left relative overflow-hidden"
                    >
                        <div className="w-10 h-10 bg-blue-100/80 rounded-full flex items-center justify-center text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                            <Users size={20} className="fill-current" />
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-bold text-lg text-text-primary leading-none mb-1">Forum</h3>
                            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wide">Diskusi Warga</p>
                        </div>
                         {/* Decorative Circle */}
                         <div className="absolute -top-8 -right-8 w-24 h-24 bg-blue-100/40 rounded-full blur-xl" />
                    </button>

                     {/* Asri AI Widget - Wide */}
                    <button 
                        onClick={() => onNavigate(View.ASRI_AI)}
                        className="col-span-2 bg-gradient-to-r from-primary-main/5 via-white/60 to-white/40 backdrop-blur-md rounded-[28px] border border-white/60 p-5 flex items-center justify-between shadow-sm active:scale-[0.98] transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#E94B8A] shadow-sm border border-[#E94B8A]/10">
                                <Sparkles size={24} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold text-base text-text-primary">Curhat dengan Asri</h3>
                                <p className="text-xs text-text-secondary">Teman cerita aman & privat (AI).</p>
                            </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-[#E94B8A]/10 flex items-center justify-center text-[#E94B8A]">
                            <ArrowRight size={16} />
                        </div>
                    </button>

                </div>
            </ScrollReveal>

            {/* 4. EMOTIONAL / FOOTER SECTION (Glass Sheet) */}
            <ScrollReveal delay={200} className="pb-8">
                <div className="mt-4 bg-white/30 backdrop-blur-md rounded-[32px] border border-white/40 p-8 text-center relative overflow-hidden">
                     {/* Soft Glow Behind Logo */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/60 rounded-full blur-3xl -z-10" />
                    
                    <img 
                        src={LOGO_URL} 
                        alt="Pade.id Footer Logo" 
                        className="w-20 h-20 mx-auto object-contain drop-shadow-lg mb-4 hover:scale-105 transition-transform duration-500" 
                    />
                    
                    <p className="text-sm font-medium text-text-secondary mb-6 leading-relaxed max-w-xs mx-auto">
                        "Langkah kecilmu untuk bersuara adalah langkah besar bagi perempuan Sasak lainnya."
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">
                         <button onClick={onToggleSafeMode} className="px-4 py-2 bg-white/60 rounded-full text-xs font-bold text-text-secondary shadow-sm hover:bg-white transition-colors">
                            Mode Aman (Beta)
                        </button>
                        <button onClick={() => onNavigate(View.HELP)} className="px-4 py-2 bg-white/60 rounded-full text-xs font-bold text-text-secondary shadow-sm hover:bg-white transition-colors">
                            Pusat Bantuan
                        </button>
                    </div>
                    
                    <div className="mt-8 pt-4 border-t border-black/5">
                        <p className="text-[10px] text-text-secondary/50 font-semibold tracking-widest uppercase">© 2024 Pade.id • NTB</p>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    </div>
  );
};