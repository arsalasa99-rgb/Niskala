import React, { useState, useEffect } from 'react';
import { Battery, Activity, Bluetooth, Radio, Navigation, AlertTriangle, Info, ShieldAlert, ArrowRight, Settings, Loader2, Check, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const batteryData = [
  { time: '00:00', value: 100 },
  { time: '04:00', value: 92 },
  { time: '08:00', value: 85 },
  { time: '12:00', value: 70 },
  { time: '16:00', value: 54 },
  { time: '20:00', value: 32 },
  { time: 'now', value: 28 },
];

export const PemantauanPerangkatScreen: React.FC = () => {
  const [pulse, setPulse] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedDayInfo, setSelectedDayInfo] = useState<{day: number, status: string} | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  const metrics = [
    { name: 'Baterai', icon: Battery, value: '28%', status: 'warning', color: 'text-amber-500', bg: 'bg-amber-100 border border-amber-200' },
    { name: 'Sensor Getar', icon: Activity, value: 'Aktif', status: 'good', color: 'text-emerald-500', bg: 'bg-emerald-100 border border-emerald-200' },
    { name: 'Bluetooth', icon: Bluetooth, value: 'Tersambung', status: 'good', color: 'text-blue-500', bg: 'bg-blue-100 border border-blue-200' },
    { name: 'Seluler (LTE)', icon: Radio, value: 'Kuat', status: 'good', color: 'text-purple-500', bg: 'bg-purple-100 border border-purple-200' },
    { name: 'GPS', icon: Navigation, value: 'Akurat', status: 'good', color: 'text-teal-500', bg: 'bg-teal-100 border border-teal-200' },
  ];

  const alerts = [
    { id: 1, type: 'SMART ALERT', title: 'Baterai perangkat pelindung menurun di bawah 30%. Segera isi daya untuk memastikan perlindungan darurat aktif.', time: '10 menit yang lalu', icon: Battery, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 2, type: 'INFO', title: 'Sinkronisasi Caching Lokal ke Blockchain Berhasil', time: '1 jam yang lalu', icon: Info, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 3, type: 'WARNING', title: 'Koneksi Seluler Tidak Stabil (Blind Spot)', time: 'Kemarin, 14:02', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50' }
  ];

  // Dummy Heatmap 14 days
  const heatmap = Array.from({ length: 14 }).map((_, i) => {
    const isBad = i === 4 || i === 10;
    return { day: 14 - i, status: isBad ? 'bad' : 'good' };
  });

  const handleSaveSettings = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSettingsOpen(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 md:gap-10 pb-20 relative">
      <div className="flex items-start justify-between gap-4 p-5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-sm mb-2">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 md:w-10 md:h-10 text-primary-main drop-shadow-sm" />
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Pemantauan Status Perangkat</h1>
          </div>
          <p className="text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed max-w-4xl pr-4 md:pr-8">
            Pantau metrik baterai, sensor, dan jaringan real-time dengan peringatan dini (Smart Alert) untuk mencegah kegagalan perangkat darurat.
          </p>
        </div>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="p-2.5 md:p-3 bg-slate-50/80 backdrop-blur rounded-full text-slate-600 hover:text-primary-main hover:bg-white shadow-sm border border-slate-200 transition-all active:scale-95 shrink-0"
        >
          <Settings className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* Section 1: Metrics & Chart */}
      <section className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {metrics.map((m, i) => (
            <div key={i} className={`glass-panel p-4 md:p-5 rounded-3xl flex flex-col items-center text-center justify-center relative overflow-hidden group hover:bg-white transition-all shadow-sm border border-slate-200 ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
              <div className={`p-3 rounded-2xl mb-3 md:mb-4 ${m.bg}`}>
                <m.icon className={`w-5 h-5 md:w-6 md:h-6 ${m.color}`} />
              </div>
              <h3 className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1.5">{m.name}</h3>
              <p className={`text-lg md:text-xl font-black font-mono text-slate-800`}>{m.value}</p>
              
              {/* Pulse Indicator */}
              <div className={`absolute top-4 right-4 w-2 h-2 md:w-2.5 md:h-2.5 rounded-full shadow-sm ${m.status === 'good' ? 'bg-emerald-400' : 'bg-amber-400'} ${pulse ? 'opacity-100 scale-110' : 'opacity-40'} transition-all duration-1000`} />
            </div>
          ))}
        </div>

        <div className="glass-panel p-4 md:p-6 rounded-3xl h-[300px] border border-slate-200 shadow-sm relative">
           <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-3xl" />
           <h3 className="text-sm font-extrabold text-slate-700 mb-6 flex items-center gap-2 relative z-10">Riwayat Kapasitas Baterai (24 Jam)</h3>
           <div className="relative z-10 w-full h-[80%]">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={batteryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 12, fontWeight: 600 }} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12, fontWeight: 600 }} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                  itemStyle={{ color: '#0f172a', fontWeight: 'bold' }} 
                />
                <Line type="monotone" dataKey="value" stroke="#E94B8A" strokeWidth={4} dot={{ r: 5, fill: '#E94B8A', strokeWidth: 0 }} activeDot={{ r: 8, fill: '#BE185D' }} />
              </LineChart>
            </ResponsiveContainer>
           </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Section 2: Smart Alerts */}
        <section className="glass-panel p-4 md:p-6 rounded-3xl flex flex-col border border-slate-200 shadow-sm h-full">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[16px] md:text-lg font-extrabold text-slate-800 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-amber-500" /> Sistem Smart Alert</h3>
          </div>
          <div className="space-y-3 flex-1">
             {alerts.map(a => (
               <div key={a.id} className={`flex gap-3 md:gap-4 items-start p-3 md:p-4 rounded-2xl border ${a.type === 'SMART ALERT' ? 'bg-amber-50/80 border-amber-200 shadow-sm' : 'bg-white/60 border-slate-200'}`}>
                  <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 shadow-sm bg-white`}>
                    <a.icon className={`w-4 h-4 md:w-5 md:h-5 ${a.color}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                       <span className={`text-[9px] md:text-[10px] font-black tracking-wider px-2 py-0.5 rounded border ${
                         a.type === 'SMART ALERT' ? 'bg-amber-100 text-amber-700 border-amber-300 animate-pulse' : 
                         a.type === 'INFO' ? 'bg-blue-100 text-blue-700 border-blue-300' : 'bg-red-100 text-red-700 border-red-300'
                       }`}>
                         {a.type}
                       </span>
                      <span className="text-[11px] font-bold text-slate-500">{a.time}</span>
                    </div>
                    <p className="font-bold text-slate-700 text-[13px] md:text-sm leading-relaxed">{a.title}</p>
                  </div>
               </div>
             ))}
          </div>
        </section>

        {/* Section 3: Heatmap */}
        <section className="glass-panel p-4 md:p-6 rounded-3xl flex flex-col border border-slate-200 shadow-sm h-full">
           <h3 className="text-[16px] md:text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-6"><Activity className="w-5 h-5 text-emerald-500" /> Kesehatan Sensor (14 Hari)</h3>
           <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-wrap gap-2 mb-6 justify-center">
                {heatmap.map((dayItem, i) => (
                  <button 
                    key={i} 
                    onClick={() => setSelectedDayInfo(dayItem)}
                    className={`w-9 h-9 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-[11px] md:text-xs font-mono font-bold transition-all hover:scale-110 shadow-sm active:scale-95 ${
                      dayItem.status === 'bad' 
                        ? 'bg-rose-100 border border-rose-300 text-rose-700 hover:bg-rose-200' 
                        : 'bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-100'
                    }`}
                  >
                    H-{dayItem.day}
                  </button>
                ))}
              </div>

              {selectedDayInfo && (
                <div className={`p-4 rounded-xl border mb-6 text-sm text-center animate-fade-in shadow-sm ${selectedDayInfo.status === 'bad' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'}`}>
                   <span className="font-bold mb-1 block">Detail Riwayat (H-{selectedDayInfo.day})</span>
                   <p className="text-[13px] font-medium leading-relaxed">
                     {selectedDayInfo.status === 'bad' 
                        ? 'Tercatat anomali sinyal (blindspot) atau baterai menurun drastis di bawah ambang batas aman pada hari ini.'
                        : 'Seluruh komponen sensor, baterai, jaringan seluler, dan modul GPS beroperasi optimal.'}
                   </p>
                </div>
              )}

              <div className="flex items-center justify-center gap-4 md:gap-8 mt-auto pt-6 border-t border-slate-200 w-full flex-wrap">
                 <div className="flex items-center gap-1.5 md:gap-2 text-[11px] md:text-sm font-bold text-slate-600">
                    <div className="w-3 h-3 md:w-4 md:h-4 bg-emerald-100 border border-emerald-300 rounded shadow-inner" /> Sehat (100%)
                 </div>
                 <div className="flex items-center gap-1.5 md:gap-2 text-[11px] md:text-sm font-bold text-slate-600">
                    <div className="w-3 h-3 md:w-4 md:h-4 bg-rose-100 border border-rose-300 rounded shadow-inner" /> Blindspot / Baterai
                 </div>
              </div>
           </div>
        </section>
      </div>

      {/* Settings Modal (Simulated) */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative animate-fade-in">
              <button onClick={() => setIsSettingsOpen(false)} className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors">
                 <X className="w-4 h-4" />
              </button>
              <h2 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                 <Settings className="w-5 h-5 text-primary-main" /> Pengaturan Sensor
              </h2>
              
              <div className="space-y-5">
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Sensitivitas Haptic (Validasi SOS)</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-main/20">
                      <option>Tinggi (1 Detik)</option>
                      <option selected>Sedang (3 Detik)</option>
                      <option>Rendah (5 Detik)</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Notifikasi Smart Alert</label>
                    <div className="flex flex-col gap-2">
                      <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                         <input type="checkbox" defaultChecked className="w-4 h-4 text-primary-main rounded border-slate-300 focus:ring-primary-main" />
                         <span className="text-sm font-medium text-slate-800">Peringatan Baterai Lemah</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                         <input type="checkbox" defaultChecked className="w-4 h-4 text-primary-main rounded border-slate-300 focus:ring-primary-main" />
                         <span className="text-sm font-medium text-slate-800">Notifikasi Kehilangan Sinyal GPS</span>
                      </label>
                    </div>
                 </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button onClick={() => setIsSettingsOpen(false)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors text-sm border border-slate-200">
                  Batal
                </button>
                <button onClick={handleSaveSettings} disabled={isSaving} className="flex-1 py-3 bg-primary-main hover:bg-rose-600 text-white font-bold rounded-xl transition-all text-sm shadow-md active:scale-95 flex items-center justify-center gap-2">
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Simpan'}
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
