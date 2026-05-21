
import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, Upload, Lock, CheckCircle, Shield, ChevronLeft, Calendar, MapPin, Clock, AlertTriangle, FileText, Check, Mic, Image as ImageIcon, X, Search, Sparkles } from 'lucide-react';
import { Button } from '../Button';
import { CATEGORIES, KABUPATEN_DATA, RELATIONSHIPS, REPORTERS } from '../../constants';
import { ScrollReveal } from '../Layout';
import { View } from '../../types'; // Ensure View is imported
import { GoogleGenAI } from "@google/genai";

const StageIndicator = ({ currentStage, totalStages }: { currentStage: number, totalStages: number }) => (
  <div className="flex items-center gap-1 mb-6 px-1">
    {Array.from({ length: totalStages }).map((_, idx) => (
      <div 
        key={idx}
        className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
          idx + 1 <= currentStage ? 'bg-primary-main flex-1' : 'bg-gray-200 w-2'
        }`}
      />
    ))}
  </div>
);

const SelectCard = ({ label, selected, onClick }: { label: string, selected: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`p-4 rounded-xl border text-left transition-all duration-300 tap-active w-full flex items-center justify-between group ${
      selected
        ? 'bg-primary-main/5 border-primary-main text-primary-dark font-medium shadow-sm'
        : 'bg-white border-border-soft text-text-primary hover:border-primary-main/30'
    }`}
  >
    <span>{label}</span>
    {selected && <Check size={18} className="text-primary-main animate-scale-in" />}
  </button>
);

// Updated Props to include onNavigate
export const LaporTehScreen: React.FC<{ onBack: () => void, onNavigate?: (view: View) => void }> = ({ onBack, onNavigate }) => {
  const [stage, setStage] = useState(0); // 0 = Intro, 1-6 = Form, 7 = Success
  
  // Form Data
  const [reportType, setReportType] = useState<string[]>([]);
  const [relationship, setRelationship] = useState('');
  const [reporterRole, setReporterRole] = useState('');
  
  const [time, setTime] = useState('Hari ini');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState({ kabupaten: '', kecamatan: '', detail: '' });
  const [isOngoing, setIsOngoing] = useState(false);
  
  const [story, setStory] = useState('');
  const [evidenceFiles, setEvidenceFiles] = useState<File[]>([]); // Simulation
  const [evidenceNote, setEvidenceNote] = useState('');
  
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [contact, setContact] = useState('');
  const [contactConsent, setContactConsent] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefining, setIsRefining] = useState(false); // AI State
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    setStage(prev => prev + 1);
    scrollToTop();
  };

  const handleBack = () => {
    if (stage === 0) onBack();
    else setStage(prev => prev - 1);
    scrollToTop();
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStage(7);
      scrollToTop();
    }, 2000);
  };

  // AI Function to refine report story
  const handleRefineStory = async () => {
    if (!story || story.length < 10) return;
    setIsRefining(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite-latest',
        contents: `Bantu rapikan kronologi laporan kejadian ini agar lebih runut, jelas, dan mudah dipahami oleh petugas. Pertahankan semua fakta, waktu, dan detail penting. Jangan menambah hal fiktif. Gunakan bahasa Indonesia yang baik dan lugas. Teks: "${story}"`,
      });
      if (response.text) {
        setStory(response.text.trim());
      }
    } catch (error) {
      console.error("AI Refine Error", error);
    } finally {
      setIsRefining(false);
    }
  };

  // --- STAGE 0: INTRO ---
  if (stage === 0) {
    return (
      <div className="min-h-screen bg-cream-mid px-6 py-10 flex flex-col items-center justify-center text-center animate-fade-in relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-main/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

        <ScrollReveal>
          <div className="w-20 h-20 bg-white rounded-3xl shadow-lg shadow-primary-main/10 flex items-center justify-center mb-6 mx-auto border border-primary-main/10">
            <Shield className="w-10 h-10 text-primary-main" />
          </div>
          <h1 className="text-3xl font-extrabold text-text-primary mb-2">Lapor Teh</h1>
          <p className="text-lg text-primary-dark font-medium mb-6">Ruang Aman untuk Bersuara.</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p className="text-text-secondary leading-relaxed mb-8 max-w-xs mx-auto">
            Kamu tidak sendirian. Ceritakan kejadian yang kamu alami atau saksikan. Identitasmu dilindungi dan kamu bisa melapor secara anonim.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex gap-4 justify-center mb-10 text-sm font-medium text-text-secondary">
             <span className="flex items-center gap-1"><CheckCircle size={16} className="text-green-500"/> Aman</span>
             <span className="flex items-center gap-1"><CheckCircle size={16} className="text-green-500"/> Anonim</span>
             <span className="flex items-center gap-1"><CheckCircle size={16} className="text-green-500"/> Didampingi</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300} className="w-full space-y-3 max-w-xs">
          <Button fullWidth onClick={handleNext} className="h-14 text-lg shadow-primary-main/20">
            Mulai Lapor
          </Button>
          <Button 
            variant="outline" 
            fullWidth 
            onClick={() => onNavigate && onNavigate(View.STATUS_LAPORAN)}
            leftIcon={<Search size={18} />}
          >
            Cek Status Laporan
          </Button>
          <Button variant="ghost" fullWidth onClick={onBack}>Kembali ke Beranda</Button>
        </ScrollReveal>
      </div>
    );
  }

  // --- STAGE 7: SUCCESS ---
  if (stage === 7) {
    return (
      <div className="min-h-screen bg-white px-6 py-10 flex flex-col items-center justify-center text-center animate-fade-in">
        <ScrollReveal>
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-600 animate-scale-in">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Laporan Berhasil Dikirim</h2>
          <p className="text-text-secondary mb-8 max-w-xs mx-auto">
            Terima kasih telah berani bersuara. Laporanmu sudah kami terima dan dienkripsi dengan aman.
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={200} className="w-full max-w-sm">
          <div className="bg-cream-top p-6 rounded-2xl border border-dashed border-primary-main/30 mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-main to-accent-purple" />
            <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">KODE TIKET ANDA</p>
            <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-border-soft">
              <span className="text-xl font-mono font-bold text-primary-dark">LPR-2024-X89</span>
              <button className="text-primary-main text-sm font-bold px-3 py-1 rounded-md hover:bg-primary-main/5 active:bg-primary-main/10 transition-colors" onClick={() => alert('Disalin!')}>
                SALIN
              </button>
            </div>
            <p className="text-xs text-text-secondary mt-3">Simpan kode ini untuk memantau status laporan.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400} className="w-full max-w-xs space-y-3">
          <Button 
            fullWidth 
            variant="primary" 
            onClick={() => onNavigate && onNavigate(View.PENDAMPINGAN)}
          >
            Minta Pendampingan
          </Button>
          <Button 
            variant="ghost" 
            fullWidth 
            onClick={onBack}
          >
            Kembali ke Beranda
          </Button>
        </ScrollReveal>
      </div>
    );
  }

  // --- FORM LAYOUT ---
  return (
    <div className="min-h-screen bg-cream-mid pb-24" ref={containerRef}>
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 px-4 py-4 border-b border-border-soft flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={handleBack} className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition-transform">
            <ChevronLeft size={24} className="text-text-primary" />
          </button>
          <div>
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Tahap {stage} dari 6</span>
            <h2 className="text-sm font-bold text-primary-main">
              {stage === 1 && "Jenis Kejadian"}
              {stage === 2 && "Waktu & Lokasi"}
              {stage === 3 && "Cerita Kejadian"}
              {stage === 4 && "Bukti (Opsional)"}
              {stage === 5 && "Privasi"}
              {stage === 6 && "Ringkasan"}
            </h2>
          </div>
        </div>
        <button onClick={onBack} className="text-xs font-bold text-text-secondary px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200">
          Keluar
        </button>
      </div>

      <div className="px-6 pt-6">
        <StageIndicator currentStage={stage} totalStages={6} />

        {/* STAGE 1: CONTEXT */}
        {stage === 1 && (
          <div className="animate-slide-in-right space-y-8">
            <ScrollReveal>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Apa yang terjadi?</h3>
                <p className="text-text-secondary text-sm">Pilih satu atau lebih kategori yang menggambarkan situasi ini.</p>
              </div>
            </ScrollReveal>
            
            <div className="space-y-3">
              {CATEGORIES.map((cat, idx) => (
                <ScrollReveal key={cat} delay={idx * 50}>
                  <SelectCard 
                    label={cat} 
                    selected={reportType.includes(cat)} 
                    onClick={() => {
                      if (reportType.includes(cat)) setReportType(prev => prev.filter(c => c !== cat));
                      else setReportType(prev => [...prev, cat]);
                    }} 
                  />
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={200}>
              <div className="space-y-4 pt-4 border-t border-border-soft">
                <label className="block text-sm font-bold text-text-primary">Siapa pelakunya?</label>
                <select 
                  className="w-full p-4 rounded-xl bg-white border border-border-soft outline-none focus:border-primary-main transition-all"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                >
                  <option value="">Pilih Hubungan</option>
                  {RELATIONSHIPS.map(rel => <option key={rel} value={rel}>{rel}</option>)}
                </select>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-text-primary">Kamu melapor sebagai?</label>
                <div className="flex flex-wrap gap-2">
                  {REPORTERS.map(role => (
                    <button
                      key={role}
                      onClick={() => setReporterRole(role)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        reporterRole === role 
                        ? 'bg-primary-main text-white shadow-md' 
                        : 'bg-white border border-border-soft text-text-secondary'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        )}

        {/* STAGE 2: TIME & LOCATION */}
        {stage === 2 && (
          <div className="animate-slide-in-right space-y-8">
             <ScrollReveal>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Kapan & Dimana?</h3>
                <p className="text-text-secondary text-sm">Informasi ini membantu kami memetakan bantuan.</p>
              </div>
            </ScrollReveal>

            <div className="space-y-6">
              <ScrollReveal delay={50}>
                 <div className="bg-white p-4 rounded-xl border border-border-soft shadow-sm">
                    <label className="block text-sm font-bold text-text-primary mb-3 flex items-center gap-2">
                       <Clock size={16} className="text-primary-main"/> Waktu Kejadian
                    </label>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                       {['Hari ini', 'Minggu ini', 'Bulan ini', 'Sudah lama'].map(t => (
                          <button 
                             key={t}
                             onClick={() => setTime(t)}
                             className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                                time === t ? 'bg-primary-main/10 text-primary-dark border border-primary-main/30' : 'bg-gray-50 text-text-secondary border border-transparent'
                             }`}
                          >
                             {t}
                          </button>
                       ))}
                    </div>
                    {(time === 'Hari ini' || time === 'Minggu ini') && (
                       <div className="animate-fade-in">
                          <input 
                             type="date" 
                             className="w-full p-3 rounded-lg bg-gray-50 border border-border-soft outline-none focus:border-primary-main"
                             value={date}
                             onChange={(e) => setDate(e.target.value)}
                          />
                       </div>
                    )}
                 </div>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                 <div className="bg-white p-4 rounded-xl border border-border-soft shadow-sm">
                    <label className="block text-sm font-bold text-text-primary mb-3 flex items-center gap-2">
                       <MapPin size={16} className="text-primary-main"/> Lokasi Kejadian
                    </label>
                    <select 
                       className="w-full p-3 mb-3 rounded-lg bg-gray-50 border border-border-soft outline-none focus:border-primary-main"
                       value={location.kabupaten}
                       onChange={(e) => setLocation({...location, kabupaten: e.target.value})}
                    >
                       <option value="">Pilih Kabupaten</option>
                       {KABUPATEN_DATA.map(k => <option key={k} value={k}>{k}</option>)}
                    </select>
                    <input 
                       placeholder="Detail lokasi (opsional), misal: Rumah, Sekolah"
                       className="w-full p-3 rounded-lg bg-gray-50 border border-border-soft outline-none focus:border-primary-main"
                       value={location.detail}
                       onChange={(e) => setLocation({...location, detail: e.target.value})}
                    />
                 </div>
              </ScrollReveal>

              <ScrollReveal delay={250}>
                 <div className="flex items-center justify-between bg-red-50 p-4 rounded-xl border border-red-100">
                    <div>
                       <p className="font-bold text-red-900 text-sm">Masih berlangsung?</p>
                       <p className="text-xs text-red-700/70">Pilih Ya jika kejadian sedang terjadi.</p>
                    </div>
                    <div 
                       onClick={() => setIsOngoing(!isOngoing)}
                       className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer ${isOngoing ? 'bg-red-500' : 'bg-gray-300'}`}
                    >
                       <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 shadow-sm ${isOngoing ? 'left-6' : 'left-1'}`} />
                    </div>
                 </div>
                 {isOngoing && (
                    <div className="mt-2 text-center animate-slide-up">
                       <p className="text-xs text-red-600 font-bold flex items-center justify-center gap-1">
                          <AlertTriangle size={12}/> Jika dalam bahaya, gunakan Tombol Darurat di Beranda.
                       </p>
                    </div>
                 )}
              </ScrollReveal>
            </div>
          </div>
        )}

        {/* STAGE 3: STORY */}
        {stage === 3 && (
          <div className="animate-slide-in-right space-y-6">
            <ScrollReveal>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Ceritakan Kejadian</h3>
                <p className="text-text-secondary text-sm">Tulis dengan kata-katamu sendiri. Tidak perlu takut salah.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
               <div className="bg-white p-1 rounded-xl border border-primary-main/30 shadow-sm focus-within:ring-2 focus-within:ring-primary-main/20 transition-all relative">
                  <textarea 
                     className="w-full min-h-[200px] p-4 rounded-lg outline-none text-text-primary resize-none placeholder:text-gray-400 placeholder:font-light leading-relaxed pb-12"
                     placeholder="Contoh: Kejadian bermula saat saya pulang sekolah..."
                     value={story}
                     onChange={(e) => setStory(e.target.value)}
                  />
                  <div className="bg-gray-50 px-4 py-2 rounded-b-lg border-t border-gray-100 flex justify-between items-center text-xs text-text-secondary">
                     <span>Minimal 30 karakter</span>
                     <span className={story.length < 30 ? 'text-red-500' : 'text-green-600'}>{story.length} kar</span>
                  </div>

                  {/* AI Refine Button */}
                  <button 
                    onClick={handleRefineStory}
                    disabled={isRefining || story.length < 20}
                    className="absolute bottom-12 right-4 text-xs font-bold text-primary-main bg-white border border-primary-main/20 px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-primary-main/5 disabled:opacity-50 transition-all shadow-sm active:scale-95"
                  >
                    <Sparkles size={12} className={isRefining ? 'animate-spin' : ''} /> 
                    {isRefining ? 'Merapikan...' : 'Bantu Rapikan'}
                  </button>
               </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
               <div className="space-y-2">
                  <p className="text-sm font-bold text-text-secondary">Bisa ceritakan tentang:</p>
                  <ul className="text-sm text-text-secondary list-disc pl-5 space-y-1">
                     <li>Apa yang sebenarnya terjadi?</li>
                     <li>Siapa saja yang ada di sana?</li>
                     <li>Bagaimana perasaan atau dampaknya bagimu?</li>
                  </ul>
               </div>
            </ScrollReveal>
          </div>
        )}

        {/* STAGE 4: EVIDENCE */}
        {stage === 4 && (
           <div className="animate-slide-in-right space-y-6">
              <ScrollReveal>
               <div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">Bukti (Opsional)</h3>
                  <p className="text-text-secondary text-sm">Bukti foto, video, atau rekaman suara bisa membantu, tapi tidak wajib.</p>
               </div>
             </ScrollReveal>

             <ScrollReveal delay={100}>
                <div className="grid grid-cols-2 gap-4">
                   <button className="flex flex-col items-center justify-center p-6 bg-white border border-border-soft rounded-xl shadow-sm active:scale-95 transition-transform hover:bg-gray-50">
                      <ImageIcon className="w-8 h-8 text-primary-main mb-2" />
                      <span className="text-sm font-medium text-text-secondary">Foto/Video</span>
                   </button>
                   <button className="flex flex-col items-center justify-center p-6 bg-white border border-border-soft rounded-xl shadow-sm active:scale-95 transition-transform hover:bg-gray-50">
                      <Mic className="w-8 h-8 text-primary-main mb-2" />
                      <span className="text-sm font-medium text-text-secondary">Rekaman</span>
                   </button>
                   <button className="flex flex-col items-center justify-center p-6 bg-white border border-border-soft rounded-xl shadow-sm active:scale-95 transition-transform hover:bg-gray-50 col-span-2 border-dashed">
                      <FileText className="w-8 h-8 text-text-secondary mb-2" />
                      <span className="text-sm font-medium text-text-secondary">Dokumen Lain</span>
                   </button>
                </div>
             </ScrollReveal>

             <ScrollReveal delay={200}>
                <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3">
                   <Lock className="w-5 h-5 text-accent-blue mt-0.5" />
                   <p className="text-xs text-blue-700 leading-relaxed">
                      File yang diunggah akan dienkripsi dan hanya bisa diakses oleh tim verifikator Pade.id.
                   </p>
                </div>
             </ScrollReveal>
           </div>
        )}

        {/* STAGE 5: PRIVACY */}
        {stage === 5 && (
           <div className="animate-slide-in-right space-y-6">
              <ScrollReveal>
               <div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">Privasi & Keamanan</h3>
                  <p className="text-text-secondary text-sm">Atur bagaimana kamu ingin identitasmu dikelola.</p>
               </div>
             </ScrollReveal>

             <ScrollReveal delay={100}>
                <div className="bg-white p-5 rounded-xl border border-border-soft shadow-sm">
                   <div className="flex justify-between items-center mb-4">
                      <div>
                         <p className="font-bold text-text-primary">Lapor sebagai Anonim</p>
                         <p className="text-xs text-text-secondary">Nama kamu tidak akan ditampilkan.</p>
                      </div>
                      <div 
                         onClick={() => setIsAnonymous(!isAnonymous)}
                         className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer ${isAnonymous ? 'bg-primary-main' : 'bg-gray-300'}`}
                      >
                         <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 shadow-sm ${isAnonymous ? 'left-6' : 'left-1'}`} />
                      </div>
                   </div>
                   {!isAnonymous && (
                      <div className="p-3 bg-yellow-50 rounded-lg text-xs text-yellow-800 animate-fade-in">
                         <p>Menonaktifkan anonim berarti petugas dapat melihat nama akun kamu.</p>
                      </div>
                   )}
                </div>
             </ScrollReveal>

             <ScrollReveal delay={200}>
                <div className="bg-white p-5 rounded-xl border border-border-soft shadow-sm">
                   <label className="block text-sm font-bold text-text-primary mb-3">Kontak Aman (Opsional)</label>
                   <input 
                      placeholder="No. WhatsApp / Email"
                      className="w-full p-3 rounded-lg bg-gray-50 border border-border-soft outline-none focus:border-primary-main mb-3"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                   />
                   <div className="flex items-start gap-3 mt-2">
                      <div 
                         onClick={() => setContactConsent(!contactConsent)}
                         className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors mt-0.5 cursor-pointer ${contactConsent ? 'bg-primary-main border-primary-main' : 'bg-white border-gray-300'}`}
                      >
                         {contactConsent && <Check size={14} className="text-white"/>}
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed cursor-pointer" onClick={() => setContactConsent(!contactConsent)}>
                         Saya bersedia dihubungi oleh pendamping Pade.id jika kasus ini memerlukan tindak lanjut khusus.
                      </p>
                   </div>
                </div>
             </ScrollReveal>
           </div>
        )}

        {/* STAGE 6: SUMMARY */}
        {stage === 6 && (
           <div className="animate-slide-in-right space-y-6">
              <ScrollReveal>
               <div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">Periksa Kembali</h3>
                  <p className="text-text-secondary text-sm">Pastikan semua informasi sudah benar sebelum dikirim.</p>
               </div>
             </ScrollReveal>

             <div className="space-y-4">
                {[
                   { label: 'Kejadian', value: reportType.join(', ') || '-' },
                   { label: 'Waktu', value: `${time}, ${date}` },
                   { label: 'Lokasi', value: `${location.kabupaten} ${location.detail ? `(${location.detail})` : ''}` },
                   { label: 'Status', value: isAnonymous ? 'Anonim' : 'Identitas Terbuka' }
                ].map((item, idx) => (
                   <ScrollReveal key={idx} delay={idx * 50}>
                      <div className="bg-white p-4 rounded-xl border border-border-soft flex justify-between items-center">
                         <div>
                            <p className="text-xs text-text-secondary uppercase font-bold">{item.label}</p>
                            <p className="text-sm font-medium text-text-primary line-clamp-1">{item.value}</p>
                         </div>
                         <button onClick={() => setStage(idx + 1)} className="text-primary-main text-xs font-bold px-3 py-1 bg-primary-main/5 rounded-full hover:bg-primary-main/10">
                            Ubah
                         </button>
                      </div>
                   </ScrollReveal>
                ))}
                
                <ScrollReveal delay={200}>
                   <div className="bg-white p-4 rounded-xl border border-border-soft">
                      <div className="flex justify-between items-center mb-2">
                         <p className="text-xs text-text-secondary uppercase font-bold">Cerita</p>
                         <button onClick={() => setStage(3)} className="text-primary-main text-xs font-bold px-3 py-1 bg-primary-main/5 rounded-full hover:bg-primary-main/10">Ubah</button>
                      </div>
                      <p className="text-sm text-text-primary italic">"{story}"</p>
                   </div>
                </ScrollReveal>
             </div>
           </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border-soft p-4 shadow-lg z-20 flex gap-3">
         {stage > 1 && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
               Kembali
            </Button>
         )}
         <Button 
            fullWidth={stage === 1} 
            className="flex-[2]"
            onClick={stage === 6 ? handleSubmit : handleNext}
            disabled={
               (stage === 1 && reportType.length === 0) ||
               (stage === 3 && story.length < 30) ||
               isSubmitting
            }
            isLoading={isSubmitting}
         >
            {stage === 6 ? 'Kirim Laporan' : 'Lanjut'}
         </Button>
      </div>
    </div>
  );
};
