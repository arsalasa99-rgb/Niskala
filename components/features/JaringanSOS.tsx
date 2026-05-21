import React, { useState, useEffect } from 'react';
import { ShieldAlert, Map, Users, Settings, History, ChevronRight, X, PhoneCall, CheckCircle, Shield, AlertTriangle, Radio, Activity } from 'lucide-react';

type Panel = 'CONTACTS' | 'TRIGGER' | 'HISTORY' | 'SETTINGS' | null;

export const JaringanSOSScreen: React.FC = () => {
  const [activePanel, setActivePanel] = useState<Panel>(null);
  
  // Trigger Logic
  const [sosState, setSosState] = useState<'IDLE' | 'COUNTDOWN' | 'ACTIVE' | 'PIN'>('IDLE');
  const [countdown, setCountdown] = useState(3);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [validating, setValidating] = useState(false);
  
  useEffect(() => {
    let t: NodeJS.Timeout;
    if (sosState === 'COUNTDOWN') {
      if (countdown > 0) {
        t = setTimeout(() => setCountdown(c => c - 1), 1000);
      } else {
        setSosState('ACTIVE');
      }
    }
    return () => clearTimeout(t);
  }, [sosState, countdown]);

  const handleSOSClick = () => {
    setActivePanel('TRIGGER');
  };

  const startSOS = () => {
    setSosState('COUNTDOWN');
    setCountdown(3);
  };
  
  const cancelSOS = () => {
    setSosState('IDLE');
    setPin('');
    setPinError(false);
  };

  const attemptCancel = () => {
    if (pin.length !== 4) {
      setPinError(true);
      return;
    }
    setValidating(true);
    setPinError(false);
    setTimeout(() => {
      setValidating(false);
      if (pin === '1234') { // Simulated accepted PIN
        cancelSOS();
        setActivePanel(null);
      } else {
        setPinError(true);
      }
    }, 1200);
  };

  const contacts = [
    { name: 'LBH Apik Tim Respon', distance: '1.2 km', verified: true, active: true },
    { name: 'SAPA 129', distance: 'Nasional', verified: true, active: true },
    { name: 'Kak Sarah (Pendamping)', distance: '4.5 km', verified: false, active: false }
  ];

  return (
    <div className="flex flex-col h-full gap-6 relative">
      <div className="flex flex-col gap-3 mb-2 p-5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 md:w-10 md:h-10 text-primary-main drop-shadow-sm" />
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Jaringan SOS Desentralisasi</h1>
          </div>
          <div className="flex items-center gap-2 bg-rose-50 text-rose-600 px-3 py-2 rounded-xl border border-rose-200 font-bold text-[12px] shadow-sm shrink-0">
            <Radio className="w-4 h-4 animate-pulse" /> Sinyal Darurat Siaga
          </div>
        </div>
        <p className="text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed max-w-4xl">
          Kirim titik lokasi dan live streaming audio secara otomatis ke relawan saat darurat via Smart Contract dengan validasi Haptic.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-[700px] lg:h-[600px] overflow-hidden relative">
        {/* Main Map Area (Simulated) */}
        <div className="flex-1 glass-panel border border-white/50 rounded-3xl relative overflow-hidden flex items-center justify-center">
          {/* Grid Background to simulate map framework */}
          <div className="absolute inset-0 z-0 opacity-30" style={{
            backgroundImage: "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
            backgroundSize: "20px 20px"
          }}></div>
          
          {/* Map Elements */}
          <div className="relative z-10 w-full h-full p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
               <div className="bg-white/80 backdrop-blur border border-white/50 p-3 rounded-xl flex items-center gap-3 shadow-sm">
                 <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                 <span className="font-bold text-sm tracking-widest text-slate-800">NETWORK STANDBY</span>
               </div>
            </div>
            
            {/* Center Pulse (User Location) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
               <div className="w-4 h-4 bg-primary-main rounded-full z-20 shadow-lg" />
               <div className="w-24 h-24 bg-primary-main/20 rounded-full absolute z-10 animate-ping" />
               <div className="absolute -bottom-8 whitespace-nowrap text-xs font-bold text-slate-700 bg-white/80 px-2 py-1 rounded-md shadow-sm border border-white/50">Posisi Anda</div>
            </div>
            
            {/* Near Contact */}
            <div className="absolute top-1/3 right-1/4 flex items-center justify-center">
               <Shield className="w-6 h-6 text-emerald-600 z-20 drop-shadow-md" />
               <div className="absolute -bottom-6 whitespace-nowrap text-xs font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded border border-white/50">LBH Mitra</div>
            </div>

            <div className="self-center mt-auto mb-4">
              <button 
                onClick={handleSOSClick}
                className="w-28 h-28 rounded-full bg-red-500 border-4 border-red-300 shadow-[0_0_30px_rgba(239,68,68,0.4)] flex items-center justify-center hover:bg-red-600 hover:border-red-400 transition-all text-white text-xl font-black tracking-wider active:scale-95"
              >
                SOS
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Nav for Panels */}
        <div className="w-full lg:w-64 flex flex-col gap-3">
           {[
             { id: 'CONTACTS', label: 'Kontak Darurat (3-5 max)', icon: Users },
             { id: 'HISTORY', label: 'Riwayat Insiden', icon: History },
             { id: 'SETTINGS', label: 'Smart Contract', icon: Settings },
           ].map(item => (
             <button
                key={item.id}
                onClick={() => setActivePanel(item.id as Panel)}
                className="flex items-center justify-between p-4 glass-panel border border-white/50 rounded-xl hover:bg-white/80 transition-colors shadow-sm"
             >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-primary-main" />
                  <span className="font-bold text-sm text-slate-800">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
             </button>
           ))}
        </div>

        {/* Sliding Panel */}
        <div className={`absolute top-0 right-0 h-full w-full lg:w-[420px] glass-panel !bg-white/95 border-l border-white/50 z-50 transform transition-transform duration-500 shadow-2xl rounded-l-3xl ${activePanel ? 'translate-x-0' : 'translate-x-full'}`}>
           <div className="flex items-center justify-between p-6 border-b border-slate-100">
             <h3 className="font-extrabold text-lg text-slate-900">
                {activePanel === 'CONTACTS' && 'Kontak Darurat (3-5)'}
                {activePanel === 'HISTORY' && 'Riwayat Insiden'}
                {activePanel === 'SETTINGS' && 'Smart Contract'}
                {activePanel === 'TRIGGER' && 'EKSEKUSI DARURAT'}
             </h3>
             <button onClick={() => {setActivePanel(null); cancelSOS();}} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
               <X className="w-5 h-5" />
             </button>
           </div>
           
           <div className="p-6 h-[calc(100%-80px)] overflow-y-auto">
             
             {/* PANEL: CONTACTS */}
             {activePanel === 'CONTACTS' && (
                <div className="space-y-4">
                   <p className="text-sm text-slate-600 font-medium mb-4">Sistem smart contract akan mengirimkan sinyal bahaya, koordinat, dan live audio ke daftar ini.</p>
                   {contacts.map((c, i) => (
                     <div key={i} className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800">{c.name}</span>
                            {c.verified && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                          </div>
                          <span className="text-xs text-slate-500 font-medium">{c.distance}</span>
                        </div>
                        <div className="w-12 h-6 bg-slate-200 rounded-full relative shadow-inner">
                          <div className={`absolute top-1 w-4 h-4 bg-white shadow rounded-full transition-all ${c.active ? 'left-7 bg-emerald-500' : 'left-1'}`} />
                        </div>
                     </div>
                   ))}
                   <button className="w-full py-4 border-2 border-dashed border-primary-main/30 rounded-xl text-primary-main font-bold hover:bg-primary-main/5 transition-colors mt-4">
                     + Tambah Kontak (Max 5)
                   </button>
                </div>
             )}

             {/* PANEL: HISTORY */}
             {activePanel === 'HISTORY' && (
                <div className="text-center text-slate-400 mt-16">
                  <History className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="font-medium text-slate-600">Belum ada insiden tercatat.</p>
                </div>
             )}

             {/* PANEL: SETTINGS */}
             {activePanel === 'SETTINGS' && (
                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-xs text-slate-500 font-bold block mb-1">CONTRACT ADDRESS</span>
                    <span className="font-mono text-sm text-primary-main break-all font-bold">0x71C...49A1</span>
                  </div>
                  <div className="space-y-3 text-sm font-medium text-slate-700">
                    <div className="flex justify-between items-center py-3 border-b border-slate-100">
                      <span>Jaringan Blockchain</span>
                      <span className="font-mono text-slate-900 font-bold bg-slate-100 px-2 py-1 rounded">Polygon (Matic)</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-slate-100">
                      <span>Radius Notifikasi SOS</span>
                      <span className="font-mono text-slate-900 font-bold bg-slate-100 px-2 py-1 rounded">10 km</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-slate-100">
                      <span>Protokol Validasi Haptic</span>
                      <span className="font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">3 Detik</span>
                    </div>
                  </div>
                </div>
             )}

             {/* PANEL: TRIGGER SOS */}
             {activePanel === 'TRIGGER' && (
                <div className="flex flex-col h-full justify-center items-center text-center">
                  {sosState === 'IDLE' && (
                    <>
                      <AlertTriangle className="w-16 h-16 text-red-500 mb-6 drop-shadow-md" />
                      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Konfirmasi Darurat</h2>
                      <div className="bg-red-50 text-red-800 p-4 rounded-xl border border-red-100 mb-8 text-sm font-medium leading-relaxed">
                        Tindakan ini akan memicu Smart Contract, mengirim lokasi live, dan memulai streaming audio rahasia ke 3-5 Kontak Darurat Anda.
                      </div>
                      <button onClick={startSOS} className="w-full py-4 bg-red-600 text-white font-black text-xl rounded-xl tracking-widest uppercase hover:bg-red-500 active:scale-95 transition-all shadow-lg shadow-red-500/30">
                        EKSEKUSI SOS
                      </button>
                    </>
                  )}
                  
                  {sosState === 'COUNTDOWN' && (
                    <div className="flex flex-col items-center w-full">
                      <div className="relative flex items-center justify-center mb-8 mt-4">
                         <div className="w-48 h-48 rounded-full border-4 border-red-500/20 animate-ping absolute" />
                         <div className="w-40 h-40 bg-red-600 rounded-full flex items-center justify-center text-6xl font-black text-white shadow-[0_0_40px_rgba(239,68,68,0.5)] z-10">
                           {countdown}
                         </div>
                      </div>
                      
                      <div className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-8 flex flex-col items-center">
                         <Activity className="w-6 h-6 text-primary-main animate-bounce mb-2" />
                         <p className="text-slate-800 font-bold text-sm text-center">
                           Protokol Validasi Getaran Aktif
                         </p>
                         <p className="text-slate-500 text-xs text-center mt-2 leading-relaxed">
                           Mencegah false positive. Perangkat memberikan haptic feedback. Memberikan jeda 3 detik bagi pengguna untuk membatalkan sinyal.
                         </p>
                      </div>

                      <button onClick={cancelSOS} className="w-full py-4 bg-white border-2 border-slate-300 text-slate-700 font-black rounded-xl uppercase hover:bg-slate-50 transition-colors">
                        BATALKAN SOS
                      </button>
                    </div>
                  )}

                  {sosState === 'ACTIVE' && (
                    <div className="flex flex-col items-center w-full mt-4">
                      <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6 border-4 border-red-200 shadow-inner">
                        <PhoneCall className="w-10 h-10 text-red-500 animate-pulse" />
                      </div>
                      <h2 className="text-3xl font-black text-red-600 mb-6 uppercase tracking-widest drop-shadow-sm">SOS AKTIF</h2>
                      
                      <div className="w-full text-left space-y-4 mb-10 bg-slate-50 border border-slate-200 p-5 rounded-2xl font-mono text-sm shadow-sm">
                        <p className="flex items-center gap-3 text-slate-700 font-bold">
                           <CheckCircle className="w-5 h-5 text-emerald-500"/> Sinyal S.Contract Terkirim
                        </p>
                        <p className="flex items-center gap-3 text-slate-700 font-bold">
                           <CheckCircle className="w-5 h-5 text-emerald-500"/> {contacts.length} Kontak Merespon
                        </p>
                        <p className="flex items-center gap-3 text-slate-700 font-bold">
                           <CheckCircle className="w-5 h-5 text-emerald-500"/> Koordinat GPS Live Tracking
                        </p>
                        <p className="flex items-center gap-3 text-red-600 animate-pulse font-bold mt-2 pt-2 border-t border-slate-200">
                           <Radio className="w-5 h-5"/> Streaming Audio Aktif...
                        </p>
                      </div>

                      <button onClick={() => setSosState('PIN')} className="w-full py-4 bg-white border-2 border-red-200 text-red-600 font-black rounded-xl hover:bg-red-50 transition-colors uppercase">
                        Hentikan Manual (Otirisasi PIN)
                      </button>
                    </div>
                  )}

                  {sosState === 'PIN' && (
                     <div className="flex flex-col items-center w-full mt-4 max-w-sm animate-fade-in text-center mx-auto">
                       <ShieldAlert className="w-12 h-12 text-slate-400 mb-6" />
                       <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2">PIN Keamanan</h2>
                       <p className="text-slate-500 text-xs mb-8">Masukkan 4-digit PIN Anda untuk menghentikan SOS secara paksa. <br/>(Simulasi: ketik 1234)</p>
                       
                       <input 
                         type="password"
                         maxLength={4}
                         placeholder="••••"
                         value={pin}
                         onChange={(e) => {
                           setPin(e.target.value.replace(/\D/g, ''));
                           setPinError(false);
                         }}
                         className={`text-center text-3xl tracking-[1em] font-mono font-black w-full bg-slate-50 border-2 rounded-xl py-4 focus:ring-4 focus:outline-none transition-all ${
                           pinError 
                             ? 'border-red-400 text-red-600 focus:ring-red-500/20' 
                             : 'border-slate-200 text-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20'
                         }`}
                       />
                       {pinError && <p className="text-red-500 font-bold text-xs mt-2 w-full text-left">PIN salah. Silakan coba lagi.</p>}

                       <div className="flex w-full gap-3 mt-8">
                          <button onClick={() => setSosState('ACTIVE')} className="flex-1 py-4 text-[13px] bg-slate-100 text-slate-600 font-black rounded-xl hover:bg-slate-200 transition-colors uppercase">
                            Batal
                          </button>
                          <button 
                            onClick={attemptCancel}
                            disabled={pin.length !== 4 || validating}
                            className="flex-[2] py-4 text-[13px] bg-slate-900 border-2 border-slate-900 text-white font-black rounded-xl hover:bg-black active:scale-95 transition-all uppercase flex justify-center items-center gap-2 disabled:opacity-50"
                          >
                            {validating ? 'Verif...' : 'Verifikasi'}
                          </button>
                       </div>
                     </div>
                  )}
                </div>
             )}

           </div>
        </div>
      </div>
    </div>
  );
};
