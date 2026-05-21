import React, { useState } from 'react';
import { ArrowLeft, Search, Clock, CheckCircle, Shield, FileText, Sparkles, AlertCircle, ChevronRight } from 'lucide-react';
import { Button } from '../Button';
import { ScrollReveal } from '../Layout';
import { View } from '../../types';

interface StatusLaporanProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
}

// Mock Data for Simulation
const MOCK_TICKET = {
  code: "LPR-2024-X89",
  type: "Kekerasan Fisik",
  date: "25 Oktober 2024",
  status: "DIVERIFIKASI", // RECEIVED, DIVERIFIKASI, ASSIGNED, IN_PROGRESS, CLOSED
  timeline: [
    { status: "Laporan Diterima", date: "25 Okt, 14:30", desc: "Laporan kamu sudah masuk ke sistem aman kami dan terenkripsi.", completed: true },
    { status: "Sedang Diverifikasi", date: "25 Okt, 15:00", desc: "Tim kami sedang meninjau laporan untuk memastikan langkah selanjutnya yang aman.", completed: true },
    { status: "Pendamping Ditugaskan", date: "-", desc: "Kami sedang mencarikan pendamping yang paling sesuai dengan lokasimu.", completed: false },
    { status: "Penanganan Selesai", date: "-", desc: "Kasus ditutup setelah kamu merasa aman.", completed: false },
  ]
};

export const StatusLaporanScreen: React.FC<StatusLaporanProps> = ({ onBack, onNavigate }) => {
  const [viewState, setViewState] = useState<'INPUT' | 'RESULT'>('INPUT');
  const [ticketInput, setTicketInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = () => {
    if (!ticketInput.trim()) return;
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      setIsLoading(false);
      // Simulate validation (Accept any code > 5 chars for demo)
      if (ticketInput.length > 5) {
        setViewState('RESULT');
      } else {
        setError('Kode tiket tidak ditemukan. Pastikan kode yang kamu masukkan benar.');
      }
    }, 1500);
  };

  // --- VIEW 1: INPUT ---
  if (viewState === 'INPUT') {
    return (
      <div className="min-h-screen bg-cream-mid flex flex-col items-center justify-center p-6 animate-fade-in relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-main/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        
        <div className="absolute top-6 left-6 z-20">
            <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 active:scale-95 transition-transform">
                <ArrowLeft className="text-text-primary" />
            </button>
        </div>

        <div className="w-full max-w-md relative z-10">
          <ScrollReveal>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-border-soft flex items-center justify-center mx-auto mb-6 text-primary-main">
                <FileText size={32} />
              </div>
              <h1 className="text-2xl font-bold text-text-primary mb-2">Status Laporan Kamu</h1>
              <p className="text-text-secondary leading-relaxed">
                Pantau perkembangan laporan secara aman menggunakan kode tiket. Identitas kamu tetap terlindungi.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="bg-white p-6 rounded-2xl border border-border-soft shadow-sm">
               <label className="block text-sm font-bold text-text-secondary mb-2 uppercase tracking-wide">Masukkan Kode Tiket</label>
               <div className="relative mb-4">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                     <Shield size={20} />
                  </div>
                  <input 
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border border-border-soft focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main outline-none font-mono text-lg text-primary-dark placeholder:text-gray-400 uppercase tracking-widest transition-all"
                    placeholder="LPR-XXXX-XXX"
                    value={ticketInput}
                    onChange={(e) => setTicketInput(e.target.value.toUpperCase())}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck="false"
                  />
               </div>
               
               {error && (
                 <div className="flex items-start gap-2 text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg animate-slide-up">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                 </div>
               )}

               <Button 
                 fullWidth 
                 size="lg" 
                 onClick={handleCheck} 
                 isLoading={isLoading}
                 disabled={!ticketInput}
               >
                 Cek Status
               </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
             <p className="text-center text-xs text-text-secondary mt-6 flex items-center justify-center gap-1 opacity-70">
                <Shield size={12} /> Tidak ada riwayat pencarian yang disimpan.
             </p>
          </ScrollReveal>
        </div>
      </div>
    );
  }

  // --- VIEW 2: RESULT ---
  return (
    <div className="min-h-screen bg-cream-mid pb-20 animate-slide-up">
        {/* Header */}
        <div className="bg-white sticky top-0 z-20 px-4 py-4 border-b border-border-soft flex items-center gap-3 shadow-sm">
            <button onClick={() => setViewState('INPUT')} className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:scale-95 transition-transform">
                <ArrowLeft size={24} className="text-text-primary" />
            </button>
            <h2 className="font-bold text-text-primary">Detail Status</h2>
        </div>

        <div className="p-6 max-w-lg mx-auto space-y-6">
            
            {/* Summary Card */}
            <ScrollReveal>
                <div className="bg-white rounded-2xl p-6 border border-border-soft shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-main/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Kode Tiket</p>
                            <h3 className="text-2xl font-mono font-bold text-primary-main tracking-wider">{MOCK_TICKET.code}</h3>
                        </div>
                        <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold border border-yellow-200">
                            PROSES
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                        <div>
                            <p className="text-xs text-text-secondary mb-1">Tanggal</p>
                            <p className="font-medium text-text-primary">{MOCK_TICKET.date}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary mb-1">Kategori</p>
                            <p className="font-medium text-text-primary">{MOCK_TICKET.type}</p>
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* Timeline */}
            <ScrollReveal delay={100}>
                <h3 className="font-bold text-text-primary mb-4 text-lg">Perkembangan Laporan</h3>
                <div className="space-y-0 relative pl-2">
                    {/* Vertical Line */}
                    <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gray-200 -z-10" />

                    {MOCK_TICKET.timeline.map((item, idx) => (
                        <div key={idx} className="flex gap-4 pb-8 last:pb-0 relative group">
                            <div className={`w-14 h-14 shrink-0 rounded-full border-4 border-cream-mid flex items-center justify-center transition-colors ${item.completed ? 'bg-primary-main text-white' : 'bg-gray-200 text-gray-400'}`}>
                                {item.completed ? <CheckCircle size={20} /> : <Clock size={20} />}
                            </div>
                            <div className={`pt-1.5 ${item.completed ? 'opacity-100' : 'opacity-60 grayscale'}`}>
                                <h4 className="font-bold text-text-primary text-base mb-1">{item.status}</h4>
                                <p className="text-xs text-text-secondary mb-1 font-mono">{item.date}</p>
                                <p className="text-sm text-text-secondary leading-relaxed bg-white/50 p-3 rounded-lg border border-border-soft/50">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal delay={200}>
                <div className="bg-white p-5 rounded-2xl border border-border-soft mt-8 space-y-3">
                    <p className="text-sm font-bold text-text-primary mb-2">Butuh dukungan lebih lanjut?</p>
                    <Button 
                        fullWidth 
                        variant="primary" 
                        onClick={() => onNavigate(View.PENDAMPINGAN)}
                        leftIcon={<Shield size={18} />}
                    >
                        Minta Pendampingan
                    </Button>
                    <Button 
                        fullWidth 
                        variant="secondary" 
                        onClick={() => onNavigate(View.ASRI_AI)}
                        leftIcon={<Sparkles size={18} />}
                    >
                        Curhat dengan Asri
                    </Button>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
                <div className="flex items-start gap-2 p-4 bg-red-50 rounded-xl border border-red-100 text-xs text-red-800 leading-relaxed">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <p>Jangan bagikan kode tiket kepada siapapun demi keamanan kamu. Catat dan simpan di tempat aman.</p>
                </div>
            </ScrollReveal>
        </div>
    </div>
  );
};