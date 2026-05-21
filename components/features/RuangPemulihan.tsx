import React, { useState } from 'react';
import { Heart, Scale, Users, Shield, MessageCircle, Lock, X, Send, Paperclip, FileText, ChevronLeft, Loader2, Check } from 'lucide-react';

type Mode = 'MENU' | 'CHAT_PSIKOLOG' | 'CHAT_PARALEGAL';

export const RuangPemulihanScreen: React.FC = () => {
  const [mode, setMode] = useState<Mode>('MENU');
  const [message, setMessage] = useState('');
  
  // Chat Simulation State
  const [messages, setMessages] = useState<{id: number, text: string, sender: 'user'|'agent', status?: 'sent'|'seen'}[]>([
    { id: 1, text: 'Halo. Saya Srikandi Pendamping yang siap mendengarkan dan mendampingimu. Ruang ini terenkripsi penuh. Ada yang ingin diceritakan?', sender: 'agent' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isEnding, setIsEnding] = useState(false);

  // Sharing Evidence Simulation
  const [isSharing, setIsSharing] = useState(false);

  const resetChat = () => {
    setMessages([
      { id: 1, text: 'Halo. Saya Srikandi Pendamping yang siap mendengarkan dan mendampingimu. Ruang ini terenkripsi penuh. Ada yang ingin diceritakan?', sender: 'agent' }
    ]);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    // Add User Message
    const newMsgId = Date.now();
    setMessages(prev => [...prev, { id: newMsgId, text: message, sender: 'user', status: 'sent' }]);
    setMessage('');
    
    // Simulate Agent Typing
    setTimeout(() => {
      // Mark as seen
      setMessages(prev => prev.map(m => m.id === newMsgId ? { ...m, status: 'seen' } : m));
      setIsTyping(true);
      
      // Agent Reply
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: mode === 'CHAT_PARALEGAL' 
             ? 'Baik, saya mengerti situasinya. Sebagai langkah awal, apakah Anda sudah memiliki bukti rekaman (BAP Mini) yang tersimpan di Brankas? Anda bisa membagikannya secara aman di sini agar saya bisa meninjau.'
             : 'Saya mengerti perasaan cemas itu sangat nyata. Tarik napas perlahan... Kamu sudah mengambil langkah yang sangat berani dengan berada di sini. Apakah kamu sedang di tempat yang aman sekarang?',
          sender: 'agent'
        }]);
      }, 3000);
    }, 1000);
  };

  const handleShareEvidence = () => {
    setIsSharing(true);
    setTimeout(() => {
       setIsSharing(false);
       setMessages(prev => [...prev, { id: Date.now(), text: '🔗 Membagikan [SHARED_EVIDENCE: REC_20260521_1045.wav - Validated Hash]', sender: 'user', status: 'sent' }]);
       setTimeout(() => {
         setIsTyping(true);
         setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { id: Date.now()+1, text: 'Terima kasih, saya sedang membuka dan memverifikasi hash dokumen tersebut...', sender: 'agent' }]);
         }, 3000);
       }, 500);
    }, 1500);
  }

  const handleEndSession = () => {
    setIsEnding(true);
    setTimeout(() => {
      setIsEnding(false);
      resetChat();
      setMode('MENU');
    }, 1500);
  }

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    if (newMode !== 'MENU') resetChat();
  }

  const articles = [
    { title: 'Apa itu Kekerasan Berbasis Gender?', category: 'Pemahaman', type: 'Panduan' },
    { title: 'Hak Hukum Saya Sebagai Penyintas', category: 'Hukum', type: 'Artikel' },
    { title: 'Teknik Grounding untuk Menenangkan Diri', category: 'Psikologis', type: 'Panduan' },
    { title: 'Langkah Awal Mengamankan Bukti (Metadata)', category: 'Praktis', type: 'Tips' },
  ];

  return (
    <div className={`flex flex-col h-full gap-6 ${mode !== 'MENU' ? 'md:h-full min-h-[85vh]' : ''}`}>
      {mode === 'MENU' ? (
        <>
          <div className="py-2 mb-4 px-4">
            <div className="flex flex-col items-start gap-3 p-5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-sm max-w-4xl w-full mx-auto">
              <div className="flex items-center gap-3">
                <Heart className="w-8 h-8 md:w-10 md:h-10 text-primary-main drop-shadow-sm" />
                <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Ruang Pemulihan Psiko-Legal Anonim</h1>
              </div>
              <p className="text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed">
                Konsultasi aman dan anonim dengan psikolog dan paralegal dari LSM pendamping untuk pemulihan trauma dan opsi hukum.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-[900px] mx-auto w-full px-4 md:px-0">
            {/* Card Psikolog */}
            <button 
              onClick={() => handleModeChange('CHAT_PSIKOLOG')}
              className="flex flex-col text-left p-6 md:p-8 rounded-3xl glass-panel border border-slate-200 hover:bg-white hover:border-orange-300 transition-all group relative overflow-hidden shadow-sm hover:shadow-md bg-white/50"
            >
              <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-orange-100 rounded-full blur-3xl group-hover:bg-orange-200 transition-colors opacity-60" />
              <div className="p-3 md:p-4 bg-white border border-orange-100 rounded-2xl w-fit mb-4 md:mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-orange-400" />
              </div>
              <h3 className="text-[20px] md:text-2xl font-extrabold mb-2 md:mb-3 text-slate-900">Pendampingan Psikologis</h3>
              <p className="text-slate-600 font-medium text-[13px] md:text-[15px] leading-relaxed mb-6 md:mb-8 flex-1 relative z-10">
                Berbicara dengan aman bersama konselor ahli yang mengerti dinamika trauma dari kekerasan.
              </p>
              <div className="flex items-center gap-2 text-[12px] md:text-sm font-extrabold text-orange-600 bg-orange-50 px-4 py-2.5 rounded-xl w-fit group-hover:bg-orange-100 transition-colors">
                Mulai Sesi Anonim <ChevronLeft className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0 rotate-180" />
              </div>
            </button>

            {/* Card Paralegal */}
            <button 
              onClick={() => handleModeChange('CHAT_PARALEGAL')}
              className="flex flex-col text-left p-6 md:p-8 rounded-3xl glass-panel border border-slate-200 hover:bg-white hover:border-primary-300 transition-all group relative overflow-hidden shadow-sm hover:shadow-md bg-white/50"
            >
              <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-primary-100 rounded-full blur-3xl group-hover:bg-primary-200 transition-colors opacity-60" />
              <div className="p-3 md:p-4 bg-white border border-primary-100 rounded-2xl w-fit mb-4 md:mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Scale className="w-6 h-6 md:w-8 md:h-8 text-primary-main" />
              </div>
              <h3 className="text-[20px] md:text-2xl font-extrabold mb-2 md:mb-3 text-slate-900">Bantuan Hukum Pro-Bono</h3>
              <p className="text-slate-600 font-medium text-[13px] md:text-[15px] leading-relaxed mb-6 md:mb-8 flex-1 relative z-10">
                Konsultasikan opsi jerat hukum dan navigasi penyusunan BAP mini bersama mitra LBH.
              </p>
              <div className="flex items-center gap-2 text-[12px] md:text-sm font-extrabold text-primary-main bg-primary-50 px-4 py-2.5 rounded-xl w-fit group-hover:bg-primary-100 transition-colors">
                Hubungi Pengacara <ChevronLeft className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0 rotate-180" />
              </div>
            </button>
          </div>

          <div className="max-w-[900px] mx-auto w-full pt-8 md:pt-12 pb-24 md:pb-8 px-4 md:px-0">
            <h3 className="text-[18px] md:text-xl font-extrabold mb-4 md:mb-6 flex items-center gap-2 md:gap-3 text-slate-900">
               <div className="p-1.5 md:p-2 bg-slate-100 rounded-lg"><FileText className="w-4 h-4 md:w-5 md:h-5 text-slate-600" /></div> Perpustakaan Edukasi Hak
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {articles.map((art, idx) => (
                <div key={idx} className="p-4 md:p-5 bg-white border border-slate-200 rounded-2xl hover:border-primary-main hover:shadow-md transition-all cursor-pointer group shadow-sm flex flex-col justify-between">
                  <div>
                     <span className={`text-[10px] font-black tracking-wider px-2 py-1 rounded-md mb-3 inline-block border ${
                       art.category === 'Hukum' ? 'bg-blue-50 text-blue-600 border-blue-200' : 
                       art.category === 'Psikologis' ? 'bg-orange-50 text-orange-600 border-orange-200' : 
                       'bg-emerald-50 text-emerald-600 border-emerald-200'
                     }`}>
                       {art.category.toUpperCase()}
                     </span>
                     <h4 className="font-extrabold text-[13px] md:text-sm text-slate-800 leading-snug group-hover:text-primary-main transition-colors">{art.title}</h4>
                  </div>
                  <p className="text-[11px] font-bold text-slate-400 mt-4 uppercase tracking-wider">{art.type}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="fixed inset-0 z-[100] bg-slate-50 flex flex-col md:flex-row overflow-hidden animate-fade-in">
          {/* Ambient Background Glow for Fullscreen */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#ffffff_0%,_#f8fafc_100%)] pointer-events-none -z-10" />
          <div className={`absolute -top-40 -left-40 w-96 h-96 rounded-full blur-[100px] opacity-20 pointer-events-none ${mode === 'CHAT_PSIKOLOG' ? 'bg-orange-400' : 'bg-primary-main'}`} />
          <div className={`absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full blur-[120px] opacity-10 pointer-events-none ${mode === 'CHAT_PSIKOLOG' ? 'bg-orange-600' : 'bg-primary-dark'}`} />

          {/* Sidebar List (Full height in standard flex) */}
          <div className="hidden md:flex flex-col w-[320px] lg:w-[380px] bg-white/60 backdrop-blur border-r border-slate-200 overflow-hidden relative z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)] h-full">
            <div className="h-16 px-4 border-b border-slate-200 bg-white/40 flex items-center justify-between shrink-0">
              <button onClick={() => setMode('MENU')} className="text-slate-600 hover:text-slate-900 flex items-center gap-1.5 text-[14px] font-extrabold hover:bg-white/60 px-3 py-2 rounded-xl transition-all active:scale-95">
                <ChevronLeft className="w-4 h-4" /> Kembali
              </button>
              <span className="text-[11px] font-bold px-2.5 py-1.5 bg-emerald-100 border border-emerald-200 text-emerald-700 rounded-lg shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/> 12 Online
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all ${i === 1 ? 'bg-white shadow-sm border border-slate-200 ring-1 ring-slate-100' : 'hover:bg-white/60 border border-transparent'}`}>
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center shadow-inner shrink-0">
                    <Users className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-extrabold text-[15px] text-slate-800 truncate">Srikandi #{849 + i}</h4>
                    <p className="text-[13px] font-medium text-slate-500 truncate">{mode === 'CHAT_PSIKOLOG' ? 'Spesialis Trauma' : 'Paralegal LBH'}</p>
                  </div>
                  {i === 1 && <div className="w-2.5 h-2.5 bg-emerald-400 border border-white rounded-full shrink-0 shadow-sm" />}
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-transparent relative z-10 h-[100dvh] pt-safe pb-safe shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
            {/* Chat Header */}
            <div className="h-16 px-3 md:px-6 border-b border-slate-200 flex items-center justify-between bg-white/80 backdrop-blur shrink-0 shadow-sm z-20">
              <div className="flex items-center gap-3">
                <button onClick={() => setMode('MENU')} className="md:hidden text-slate-600 hover:text-slate-900 p-2.5 bg-slate-100 rounded-full shadow-sm border border-slate-200 active:scale-95 transition-transform">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-slate-100 flex items-center justify-center shadow-inner border border-slate-200 shrink-0">
                  <Users className="w-5 h-5 md:w-6 md:h-6 text-slate-400" />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-extrabold text-slate-800 text-[14px] md:text-[16px] leading-tight max-w-[160px] md:max-w-none truncate">Srikandi Pendamping #850</h3>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 mt-0.5">
                    <Lock className="w-3 h-3" /> Encrypted
                  </div>
                </div>
              </div>
              <button 
                 onClick={handleEndSession}
                 disabled={isEnding}
                 className="text-[11px] md:text-[12px] font-extrabold px-3 md:px-4 py-2 border border-red-200 text-red-600 bg-red-50 rounded-xl hover:bg-red-600 hover:border-red-600 hover:text-white transition-all shadow-sm flex items-center gap-2 active:scale-95"
              >
                {isEnding ? <><Loader2 className="w-3.5 h-3.5 animate-spin"/> MENGAKHIRI...</> : 'AKHIRI SESI'}
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-5 md:space-y-6">
              <div className="text-center pb-4">
                <div className="inline-block px-5 py-3 bg-white/80 backdrop-blur border border-slate-200 rounded-2xl text-[12px] md:text-[13px] font-medium text-slate-600 shadow-sm leading-relaxed max-w-md mx-auto">
                  Identitas Anda dialiaskan sebagai <strong className="text-slate-800">"Anonim_842"</strong>.<br/>
                  {mode === 'CHAT_PARALEGAL' && <span className="mt-1 block">Anda dapat mengatur visibilitas dokumen ke Srikandi ini.</span>}
                </div>
              </div>
              
              {messages.map((msg) => (
                 <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                    <div className={`max-w-[88%] md:max-w-[75%] p-4 rounded-[20px] text-[14px] md:text-[15px] font-medium shadow-sm flex flex-col leading-relaxed ${
                       msg.sender === 'user' 
                          ? 'rounded-tr-sm bg-primary-main text-white shadow-[0_4px_12px_rgba(233,75,138,0.25)]'
                          : 'rounded-tl-sm bg-white text-slate-800 border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.02)]'
                    }`}>
                       {msg.text}
                       {msg.sender === 'user' && msg.status === 'seen' && (
                         <div className="text-[11px] text-white/80 self-end mt-1.5 flex items-center gap-1 font-bold">
                            Dilihat <Check className="w-3.5 h-3.5"/>
                         </div>
                       )}
                    </div>
                 </div>
              ))}

              {isTyping && (
                 <div className="flex justify-start animate-fade-in">
                    <div className="max-w-[85%] p-4.5 rounded-[20px] rounded-tl-sm bg-white text-slate-800 border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex items-center gap-1.5">
                       <div className="w-2h-2 md:w-2.5 md:h-2.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                       <div className="w-2h-2 md:w-2.5 md:h-2.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                       <div className="w-2h-2 md:w-2.5 md:h-2.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                 </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-3 md:p-5 border-t border-slate-200 bg-white/90 backdrop-blur z-20 shrink-0">
              {mode === 'CHAT_PARALEGAL' && (
                <div className="mb-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[13px] shadow-sm gap-3">
                   <span className="text-slate-700 font-bold flex items-center gap-2">
                     <Lock className="w-4 h-4 text-emerald-500"/> Bagikan Bukti dari Brankas?
                   </span>
                   <button 
                      onClick={handleShareEvidence}
                      disabled={isSharing}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-primary-main font-extrabold hover:bg-slate-50 active:scale-95 transition-all shadow-sm w-full sm:w-auto"
                   >
                     {isSharing ? <Loader2 className="w-4 h-4 animate-spin"/> : <FileText className="w-4 h-4" />} 
                     {isSharing ? 'Membagikan...' : 'Pilih Bukti'}
                   </button>
                </div>
              )}
              <div className="flex items-end gap-2 md:gap-3">
                <button className="p-3 md:p-3.5 bg-slate-50 border border-slate-200 rounded-full text-slate-500 hover:text-primary-main hover:border-primary-main shadow-sm transition-all shrink-0 active:scale-95 mb-0.5">
                   <Paperclip className="w-5 h-5" />
                </button>
                <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-inner flex overflow-hidden focus-within:border-primary-main focus-within:ring-2 focus-within:ring-primary-main/20 transition-all">
                  <textarea 
                    placeholder="Ketik balasan aman..." 
                    className="flex-1 bg-transparent px-4 py-3 text-[14px] md:text-[15px] text-slate-800 focus:outline-none font-medium resize-none min-h-[48px] max-h-[120px]"
                    value={message}
                    rows={1}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      e.target.style.height = 'inherit';
                      e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                    }}
                    onKeyDown={(e) => { 
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                        e.currentTarget.style.height = 'inherit';
                      }
                    }}
                  />
                </div>
                <button 
                  onClick={() => {
                    handleSendMessage();
                    const ta = document.querySelector('textarea');
                    if (ta) ta.style.height = 'inherit';
                  }}
                  disabled={!message.trim()}
                  className={`p-3 md:p-3.5 rounded-full shadow-md transition-all shrink-0 flex items-center justify-center mb-0.5 ${
                     message.trim() ? 'bg-primary-main text-white hover:bg-primary-dark active:scale-95' : 'bg-slate-100 border border-slate-200 text-slate-400'
                  }`}
                >
                   <Send className="w-5 h-5 md:ml-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

