import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, Phone, Users, Calendar, CheckCircle, Shield, X } from 'lucide-react';
import { Button } from '../Button';
import { ScrollReveal } from '../Layout';
import { View } from '../../types';

interface PendampinganProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
}

const OptionCard = ({ title, desc, icon: Icon, selected, onClick }: any) => (
  <button
    onClick={onClick}
    className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group active:scale-[0.98] ${
      selected 
      ? 'bg-primary-main text-white shadow-lg shadow-primary-main/30 border-primary-main' 
      : 'bg-white border-border-soft text-text-primary hover:border-primary-main/30'
    }`}
  >
    <div className="flex items-start gap-4 relative z-10">
       <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${
          selected ? 'bg-white/20 text-white' : 'bg-primary-main/10 text-primary-main'
       }`}>
          <Icon size={24} />
       </div>
       <div>
          <h3 className={`font-bold text-lg mb-1 ${selected ? 'text-white' : 'text-text-primary'}`}>{title}</h3>
          <p className={`text-sm leading-relaxed ${selected ? 'text-white/90' : 'text-text-secondary'}`}>{desc}</p>
       </div>
    </div>
    {selected && <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />}
  </button>
);

export const PendampinganFlow: React.FC<PendampinganProps> = ({ onBack, onNavigate }) => {
  const [step, setStep] = useState(1); // 1: Intro, 2: Select, 3: Details, 4: Confirm, 5: Success
  const [type, setType] = useState<'CHAT' | 'CALL' | 'MEET' | null>(null);
  const [details, setDetails] = useState({ contact: '', time: '', location: '' });
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step === 2 && !type) return;
    if (step === 3 && !details.contact) return; // Simple validation
    setStep(prev => prev + 1);
  };

  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(5);
    }, 2000);
  };

  // STEP 1: INTRO
  if (step === 1) {
    return (
      <div className="min-h-screen bg-cream-mid flex flex-col items-center justify-center p-6 animate-fade-in relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary-main/5 to-transparent pointer-events-none" />
        
        <div className="absolute top-6 left-6 z-20">
           <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 active:scale-95">
             <X className="text-text-primary" />
           </button>
        </div>

        <div className="max-w-md w-full relative z-10 text-center">
           <ScrollReveal>
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-border-soft flex items-center justify-center mx-auto mb-8 text-primary-main transform rotate-3">
                 <Shield size={40} />
              </div>
              <h1 className="text-2xl font-bold text-text-primary mb-4">Minta Pendampingan</h1>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                 Pendampingan bertujuan menemani kamu, bukan memaksa. Kamu bebas memilih cara komunikasi yang paling nyaman untukmu.
              </p>
           </ScrollReveal>
           
           <ScrollReveal delay={100}>
              <Button fullWidth size="lg" onClick={() => setStep(2)}>Lanjutkan</Button>
              <button onClick={onBack} className="mt-4 text-sm font-medium text-text-secondary hover:text-text-primary">
                 Nanti Saja
              </button>
           </ScrollReveal>
        </div>
      </div>
    );
  }

  // STEP 5: SUCCESS
  if (step === 5) {
     return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 animate-fade-in text-center">
           <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-600 animate-scale-in">
              <CheckCircle size={48} />
           </div>
           <h2 className="text-2xl font-bold text-text-primary mb-2">Permintaan Terkirim</h2>
           <p className="text-text-secondary mb-8 max-w-xs mx-auto">
              Tim pendamping akan menghubungi kamu melalui {type === 'CHAT' ? 'Chat Aplikasi' : details.contact} sesuai waktu yang kamu pilih.
           </p>
           
           <div className="w-full max-w-xs space-y-3">
              <Button fullWidth onClick={() => onNavigate(View.STATUS_LAPORAN)}>Pantau Status Laporan</Button>
              <Button variant="ghost" fullWidth onClick={() => onNavigate(View.HOME)}>Kembali ke Beranda</Button>
           </div>
        </div>
     );
  }

  // WIZARD LAYOUT
  return (
    <div className="min-h-screen bg-cream-mid pb-24 animate-slide-up">
      <div className="bg-white sticky top-0 z-20 px-4 py-4 border-b border-border-soft flex items-center gap-3">
         <button onClick={() => setStep(prev => prev - 1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:scale-95">
            <ArrowLeft className="text-text-primary" />
         </button>
         <div className="flex-1">
            <div className="h-1 bg-gray-100 rounded-full w-full overflow-hidden">
               <div 
                  className="h-full bg-primary-main transition-all duration-500" 
                  style={{ width: `${((step-1)/3)*100}%` }} 
               />
            </div>
         </div>
         <span className="text-xs font-bold text-text-secondary w-8 text-right">{step-1}/3</span>
      </div>

      <div className="p-6 max-w-lg mx-auto">
         
         {/* STEP 2: SELECT TYPE */}
         {step === 2 && (
            <div className="space-y-6 animate-fade-in">
               <div>
                  <h2 className="text-xl font-bold text-text-primary mb-2">Pilih Jenis Pendampingan</h2>
                  <p className="text-text-secondary text-sm">Pilih metode yang membuatmu merasa paling aman.</p>
               </div>

               <div className="space-y-3">
                  <OptionCard 
                     title="Pendampingan Chat" 
                     desc="Pendamping akan menemani kamu melalui fitur chat aman di aplikasi Pade.id."
                     icon={MessageSquare}
                     selected={type === 'CHAT'}
                     onClick={() => setType('CHAT')}
                  />
                  <OptionCard 
                     title="Telepon Suara" 
                     desc="Pendamping akan menghubungi kamu di nomor pribadi pada waktu yang kamu pilih."
                     icon={Phone}
                     selected={type === 'CALL'}
                     onClick={() => setType('CALL')}
                  />
                  <OptionCard 
                     title="Tatap Muka" 
                     desc="Bertemu langsung dengan pendamping di lokasi aman (Rumah Aman/Kantor Desa)."
                     icon={Users}
                     selected={type === 'MEET'}
                     onClick={() => setType('MEET')}
                  />
               </div>
            </div>
         )}

         {/* STEP 3: DETAILS */}
         {step === 3 && (
            <div className="space-y-6 animate-fade-in">
               <div>
                  <h2 className="text-xl font-bold text-text-primary mb-2">Detail Kontak & Waktu</h2>
                  <p className="text-text-secondary text-sm">Informasi ini hanya dilihat oleh pendampingmu.</p>
               </div>

               <div className="bg-white p-6 rounded-2xl border border-border-soft space-y-4">
                  {type !== 'CHAT' && (
                     <div>
                        <label className="block text-sm font-bold text-text-secondary mb-2">Nomor HP / WhatsApp</label>
                        <input 
                           className="w-full p-3 bg-gray-50 border border-border-soft rounded-xl outline-none focus:border-primary-main"
                           placeholder="0812..."
                           value={details.contact}
                           onChange={(e) => setDetails({...details, contact: e.target.value})}
                           type="tel"
                        />
                     </div>
                  )}

                  <div>
                     <label className="block text-sm font-bold text-text-secondary mb-2">Waktu yang Nyaman</label>
                     <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <select 
                           className="w-full pl-10 pr-4 p-3 bg-gray-50 border border-border-soft rounded-xl outline-none focus:border-primary-main appearance-none"
                           value={details.time}
                           onChange={(e) => setDetails({...details, time: e.target.value})}
                        >
                           <option value="">Pilih Waktu...</option>
                           <option value="SEGERA">Secepatnya (Urgent)</option>
                           <option value="PAGI">Pagi (08:00 - 12:00)</option>
                           <option value="SIANG">Siang (12:00 - 15:00)</option>
                           <option value="SORE">Sore (15:00 - 18:00)</option>
                           <option value="MALAM">Malam (19:00 - 21:00)</option>
                        </select>
                     </div>
                  </div>

                  {type === 'MEET' && (
                     <div>
                        <label className="block text-sm font-bold text-text-secondary mb-2">Wilayah / Lokasi</label>
                        <input 
                           className="w-full p-3 bg-gray-50 border border-border-soft rounded-xl outline-none focus:border-primary-main"
                           placeholder="Kecamatan / Desa..."
                           value={details.location}
                           onChange={(e) => setDetails({...details, location: e.target.value})}
                        />
                     </div>
                  )}
               </div>

               <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div 
                     onClick={() => setAgreed(!agreed)}
                     className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors cursor-pointer ${agreed ? 'bg-primary-main border-primary-main' : 'bg-white border-gray-300'}`}
                  >
                     {agreed && <CheckCircle size={14} className="text-white" />}
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed cursor-pointer" onClick={() => setAgreed(!agreed)}>
                     Saya setuju untuk dihubungi oleh pendamping Pade.id sesuai pilihan di atas. Saya mengerti saya bisa membatalkan ini kapan saja.
                  </p>
               </div>
            </div>
         )}

         {/* STEP 4: CONFIRMATION */}
         {step === 4 && (
            <div className="space-y-6 animate-fade-in">
               <div>
                  <h2 className="text-xl font-bold text-text-primary mb-2">Konfirmasi Permintaan</h2>
                  <p className="text-text-secondary text-sm">Pastikan data berikut sudah benar.</p>
               </div>

               <div className="bg-white p-6 rounded-2xl border border-border-soft space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                     <span className="text-sm text-text-secondary">Metode</span>
                     <span className="font-bold text-primary-main bg-primary-main/5 px-3 py-1 rounded-lg">
                        {type === 'CHAT' ? 'Chat Aplikasi' : type === 'CALL' ? 'Telepon Suara' : 'Tatap Muka'}
                     </span>
                  </div>
                  {type !== 'CHAT' && (
                     <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                        <span className="text-sm text-text-secondary">Kontak</span>
                        <span className="font-medium text-text-primary">{details.contact}</span>
                     </div>
                  )}
                  <div className="flex justify-between items-center">
                     <span className="text-sm text-text-secondary">Waktu</span>
                     <span className="font-medium text-text-primary">{details.time || 'Secepatnya'}</span>
                  </div>
               </div>

               <p className="text-center text-xs text-text-secondary bg-gray-100 p-3 rounded-lg">
                  Permintaan ini bersifat rahasia dan hanya diteruskan ke koordinator pendamping.
               </p>
            </div>
         )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border-soft shadow-lg z-20">
         <Button 
            fullWidth 
            onClick={step === 4 ? handleSubmit : handleNext}
            disabled={(step === 2 && !type) || (step === 3 && !agreed)}
            isLoading={isLoading}
         >
            {step === 4 ? 'Kirim Permintaan' : 'Lanjut'}
         </Button>
      </div>
    </div>
  );
};