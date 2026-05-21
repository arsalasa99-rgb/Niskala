import React, { useState, useEffect } from 'react';
import { ChevronRight, Upload, MapPin, Calendar, Clock, Lock, CheckCircle, Shield, Phone, Mic, Send, X, Share2, Bookmark, ShieldAlert, BookOpen } from 'lucide-react';
import { Button } from './Button';
import { View } from '../types';
import { KABUPATEN_DATA, CATEGORIES } from '../constants';
import { EDU_DATA } from '../data/education';
import { STORY_DATA } from '../data/stories';

// --- Components ---

const Stepper = ({ currentStep, totalSteps }: { currentStep: number, totalSteps: number }) => (
  <div className="flex items-center justify-center gap-2 mb-8">
    {Array.from({ length: totalSteps }).map((_, idx) => (
      <div 
        key={idx}
        className={`h-2 rounded-full transition-all duration-300 ${
          idx + 1 === currentStep ? 'w-8 bg-primary-pink' : 'w-2 bg-border-soft'
        }`}
      />
    ))}
  </div>
);

const GlassInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    {...props}
    className="w-full px-4 py-3 rounded-xl glass-surface border border-border-soft focus:border-primary-pink focus:ring-2 focus:ring-primary-pink/20 outline-none transition-all placeholder:text-gray-400"
  />
);

const GlassTextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea 
    {...props}
    className="w-full px-4 py-3 rounded-xl glass-surface border border-border-soft focus:border-primary-pink focus:ring-2 focus:ring-primary-pink/20 outline-none transition-all placeholder:text-gray-400 min-h-[120px]"
  />
);

// --- Feature Screens ---

// 1. Lapor Teh
export const LaporTehScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    location: '',
    date: '',
    chronology: '',
    isAnonymous: true
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const toggleCategory = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(prev => prev.filter(c => c !== cat));
    } else {
      setSelectedCategories(prev => [...prev, cat]);
    }
  };

  const handleNext = () => {
    if (step === 1 && selectedCategories.length === 0) {
      alert("Pilih minimal satu kategori");
      return;
    }
    if (step === 2 && (!formData.location || !formData.chronology)) {
      alert("Mohon lengkapi data wajib");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleSubmit = () => {
    // Simulate upload
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setShowSuccess(true);
      }
    }, 200);
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Laporan Terkirim</h2>
        <p className="text-text-secondary mb-8">Laporan Anda telah kami terima dan terenkripsi aman.</p>
        
        <div className="w-full bg-white p-4 rounded-xl border border-dashed border-border-soft mb-8">
          <p className="text-xs text-text-secondary mb-1">KODE TIKET ANDA</p>
          <div className="flex justify-between items-center">
            <span className="text-xl font-mono font-bold text-primary-dark">TCK-2938-XOY</span>
            <button className="text-accent-blue text-sm font-semibold" onClick={() => alert('Disalin!')}>Salin</button>
          </div>
        </div>

        <div className="w-full space-y-3">
          <Button fullWidth onClick={() => alert('Membuka layanan pendampingan...')}>Minta Pendampingan</Button>
          <Button variant="ghost" fullWidth onClick={onBack}>Kembali ke Beranda</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="sm" onClick={() => step > 1 ? setStep(step - 1) : onBack()} className="!p-0 mr-4">
           <ChevronRight className="rotate-180" />
        </Button>
        <h2 className="text-xl font-bold">Lapor Teh</h2>
      </div>

      <Stepper currentStep={step} totalSteps={3} />

      {step === 1 && (
        <div className="animate-slide-in-right">
          <h3 className="text-lg font-semibold mb-2">Apa yang terjadi?</h3>
          <p className="text-text-secondary mb-6 text-sm">Pilih kategori yang sesuai dengan situasi yang Anda alami atau saksikan.</p>
          <div className="grid grid-cols-1 gap-3 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  selectedCategories.includes(cat)
                    ? 'bg-primary-pink/10 border-primary-pink text-primary-dark font-medium'
                    : 'bg-white border-border-soft text-text-primary hover:border-primary-pink/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <Button fullWidth onClick={handleNext}>Lanjut</Button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-slide-in-right">
          <h3 className="text-lg font-semibold mb-6">Detail Kejadian</h3>
          
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm font-medium mb-2 text-text-secondary">Lokasi Kejadian</label>
              <select 
                className="w-full px-4 py-3 rounded-xl glass-surface border border-border-soft outline-none"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              >
                <option value="">Pilih Kabupaten</option>
                {KABUPATEN_DATA.map(k => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-text-secondary">Waktu Kejadian</label>
              <GlassInput 
                type="date" 
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-text-secondary">Kronologi Singkat</label>
              <GlassTextArea 
                placeholder="Ceritakan apa yang terjadi..."
                value={formData.chronology}
                onChange={(e) => setFormData({...formData, chronology: e.target.value})}
              />
            </div>
          </div>
          
          <div className="flex gap-3">
             <Button variant="secondary" className="flex-1" onClick={() => alert('Draft Tersimpan')}>Simpan Draft</Button>
             <Button variant="primary" className="flex-1" onClick={handleNext}>Lanjut</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-slide-in-right">
          <h3 className="text-lg font-semibold mb-6">Bukti & Privasi</h3>
          
          <div className="mb-6">
            <div className="border-2 border-dashed border-border-soft rounded-xl p-8 flex flex-col items-center justify-center text-text-secondary bg-white/30">
              <Upload className="mb-2 w-8 h-8 text-primary-pink/50" />
              <span className="text-sm">Upload Foto/Video/Dokumen</span>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3 mb-8">
             <Lock className="w-5 h-5 text-accent-blue mt-0.5" />
             <div>
                <h4 className="font-semibold text-accent-blue text-sm">Identitas Terlindungi</h4>
                <p className="text-xs text-blue-700/70 mt-1">Laporan Anda otomatis bersifat anonim. Kami menjaga kerahasiaan Anda.</p>
             </div>
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
             <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
               <div className="bg-primary-pink h-2.5 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
             </div>
          )}

          <Button fullWidth onClick={handleSubmit} isLoading={uploadProgress > 0 && uploadProgress < 100}>
            {uploadProgress > 0 ? 'Mengirim...' : 'Kirim Laporan'}
          </Button>
        </div>
      )}
    </div>
  );
};

// 2. Darurat (Modal Full Screen)
export const EmergencyScreen: React.FC<{ onClose: () => void, isSafeMode: boolean }> = ({ onClose, isSafeMode }) => {
  const [countdown, setCountdown] = useState<number | null>(null);
  
  useEffect(() => {
    let timer: any;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      // Trigger call
      window.location.href = "tel:112";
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
    <div className="fixed inset-0 z-50 bg-red-50 flex flex-col animate-fade-in">
      <div className="p-4 flex justify-end">
        <button onClick={onClose} className="p-2 bg-white rounded-full shadow-md">
          <X className="w-6 h-6 text-text-secondary" />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
           <ShieldAlert className="w-12 h-12 text-red-600" />
        </div>
        
        <h2 className="text-3xl font-bold text-red-900 mb-2">
          {isSafeMode ? 'Kontak Cepat' : 'Darurat Merariq Kodeq?'}
        </h2>
        <p className="text-red-800/70 mb-10 max-w-xs mx-auto">
          {isSafeMode 
            ? 'Hubungkan ke layanan bantuan segera.' 
            : 'Kami akan menghubungkan Anda dengan satgas perlindungan anak dan aparat desa.'}
        </p>

        {countdown !== null ? (
          <div className="mb-8">
            <div className="text-6xl font-bold text-red-600 mb-4">{countdown}</div>
            <Button variant="outline" onClick={handleCancel} className="border-red-200 text-red-500">Batalkan</Button>
          </div>
        ) : (
          <button 
            onClick={handleCall}
            className="w-48 h-48 rounded-full bg-gradient-to-b from-red-500 to-red-600 text-white font-bold text-xl shadow-xl shadow-red-500/40 active:scale-95 transition-all flex flex-col items-center justify-center mb-6"
          >
            <Phone className="w-8 h-8 mb-2" />
            <span>HUBUNGKAN</span>
          </button>
        )}

        <div className="grid grid-cols-2 gap-4 w-full mt-6">
           <Button variant="glass" leftIcon={<MapPin size={16}/>} className="text-sm">Kirim Lokasi</Button>
           <Button variant="glass" leftIcon={<BookOpen size={16}/>} className="text-sm">Panduan</Button>
        </div>
      </div>
    </div>
  );
};

// 3. Asri.AI
export const AsriAIScreen: React.FC = () => {
  const [messages, setMessages] = useState<{text: string, isUser: boolean}[]>([
    { text: "Halo, saya Asri. Ada yang bisa saya bantu terkait hukum adat atau perlindungan anak?", isUser: false }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { text: input, isUser: true }]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { text: "Terima kasih atas pertanyaan Anda. Untuk kasus ini, disarankan melapor melalui fitur Lapor Teh agar tercatat resmi.", isUser: false }]);
    }, 1500);
  };

  const quickChips = ["Hukum Merariq", "Hak Asuh Anak", "Lapor KDRT"];

  return (
    <div className="flex flex-col h-[calc(100vh-80px)]">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.isUser 
                ? 'bg-primary-pink text-white rounded-tr-none' 
                : 'bg-white shadow-sm border border-border-soft text-text-primary rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-border-soft flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150" />
             </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white/80 backdrop-blur-md border-t border-border-soft">
        <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar">
           {quickChips.map(chip => (
             <button key={chip} onClick={() => setInput(chip)} className="whitespace-nowrap px-3 py-1 rounded-full bg-primary-pink/10 text-primary-dark text-xs font-medium">
               {chip}
             </button>
           ))}
        </div>
        <div className="flex gap-2">
           <input 
             value={input}
             onChange={(e) => setInput(e.target.value)}
             className="flex-1 px-4 py-3 rounded-full bg-gray-100 border-none outline-none focus:ring-2 focus:ring-primary-pink/50"
             placeholder="Tanya Asri..."
           />
           <button onClick={handleSend} className="p-3 bg-primary-pink text-white rounded-full shadow-md active:scale-95 transition-transform">
             <Send size={20} />
           </button>
        </div>
      </div>
    </div>
  );
};

// 4. Bale Edukasi (Simple Grid)
export const BaleEdukasiScreen: React.FC = () => (
  <div className="px-4 py-6">
    <h2 className="text-2xl font-bold mb-4">Bale Edukasi</h2>
    <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
       {['Semua', 'Hukum', 'Kesehatan', 'Psikologi'].map(c => (
         <button key={c} className="px-4 py-2 rounded-full bg-white border border-border-soft whitespace-nowrap text-sm first:bg-primary-pink first:text-white first:border-primary-pink">
            {c}
         </button>
       ))}
    </div>
    
    <div className="grid grid-cols-1 gap-4">
       {EDU_DATA.map(module => (
         <div key={module.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-border-soft active:scale-[0.99] transition-transform">
            <div className="h-32 bg-gray-200 relative">
               <img src={module.thumbnail_url} alt={module.title} className="w-full h-full object-cover" />
               <span className="absolute top-2 right-2 px-2 py-1 bg-black/60 text-white text-xs rounded">{module.duration}</span>
            </div>
            <div className="p-4">
               <div className="text-xs text-primary-pink font-semibold mb-1">{module.category}</div>
               <h3 className="font-bold text-text-primary mb-3">{module.title}</h3>
               <Button variant="outline" size="sm" fullWidth>Mulai Baca</Button>
            </div>
         </div>
       ))}
    </div>
  </div>
);