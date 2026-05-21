import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, MessageSquare, ShieldCheck, Sparkles, Send, X, Headphones, Zap } from 'lucide-react';
import { FAQ_DATA } from '../../data/faq';
import { ScrollReveal } from '../Layout';
import { Button } from '../Button';
import { View } from '../../types';
import { GoogleGenAI } from "@google/genai";

interface HelpProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
}

// --- CHAT MODAL COMPONENT (CS) ---
const ChatCSModal = ({ onClose }: { onClose: () => void }) => {
  const [messages, setMessages] = useState<{role: 'user'|'model', text: string}[]>([
    { role: 'model', text: "Halo! Saya Admin Pade.id. Ada yang bisa saya bantu?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const aiClient = useRef<any>(null);

  useEffect(() => {
    // Initialize Gemini 3 Pro Preview as requested
    // Configured for concise answers to emulate 'fast response' perception
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      aiClient.current = ai.chats.create({
        model: 'gemini-3-pro-preview', 
        config: {
          // System instruction: Human persona, strictly no AI mention, concise output for speed
          systemInstruction: `Peran: Kamu adalah Staf Admin Customer Service (CS) manusia untuk aplikasi Pade.id.
          
          Tugas Utama:
          1. Menjawab keluhan atau pertanyaan pengguna dengan CEPAT dan SOLUTIF.
          2. Prioritaskan jawaban yang RINGKAS (maksimal 2-3 kalimat) agar pengguna tidak menunggu lama membaca.
          
          Rules Branding (PENTING):
          - JANGAN PERNAH menyebut diri sebagai AI, Bot, Gemini, atau mesin. Kamu adalah Admin Manusia.
          - Jika user bertanya "kamu siapa?", jawab "Saya Admin Pade.id".
          
          Panduan Topik:
          - Masalah Teknis (Login, Error): Beri solusi langkah demi langkah yang singkat.
          - Masalah Fitur: Jelaskan fungsi fitur (Lapor Teh, Asri AI, dll) dengan sederhana.
          - Curhat/Masalah Berat: Arahkan dengan sopan ke fitur 'Lapor Teh' (untuk kasus hukum) atau 'Asri AI' (untuk teman curhat), karena CS hanya menangani teknis aplikasi.
          
          Tone of Voice: Ramah, Profesional, Sigap.`,
          temperature: 0.4, // Low temp for focused, faster deterministic outputs
        }
      });
    } catch (e) {
      console.error("Connection Error", e);
    }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);

    try {
      if (aiClient.current) {
        const result = await aiClient.current.sendMessage({ message: userText });
        const responseText = result.text || "Mohon maaf, bisa ulangi pertanyaan Anda?";
        setMessages(prev => [...prev, { role: 'model', text: responseText }]);
      } else {
        // Fallback simulation if init failed
        setTimeout(() => {
           setMessages(prev => [...prev, { role: 'model', text: "Mohon maaf, sistem sedang sibuk. Silakan coba sesaat lagi." }]);
        }, 1000);
      }
    } catch (error) {
      console.error("Chat Error", error);
      setMessages(prev => [...prev, { role: 'model', text: "Koneksi terganggu. Silakan periksa internet Anda dan coba lagi." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto transition-opacity" onClick={onClose} />
      
      <div className="bg-white w-full max-w-md h-[80vh] sm:h-[600px] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col pointer-events-auto animate-slide-up relative overflow-hidden">
        {/* Header */}
        <div className="bg-primary-main p-4 flex items-center justify-between text-white shadow-md z-10">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md relative">
                 <Headphones size={20} className="text-white" />
                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-primary-main rounded-full animate-pulse"></div>
              </div>
              <div>
                 <h3 className="font-bold text-base leading-tight">Admin Pade.id</h3>
                 <div className="flex items-center gap-1 opacity-90">
                    <Zap size={10} className="fill-yellow-300 text-yellow-300" />
                    <span className="text-[10px] font-medium">Fast Response</span>
                 </div>
              </div>
           </div>
           <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <X size={20} />
           </button>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
           {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                 <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-primary-main text-white rounded-tr-none' 
                    : 'bg-white text-text-primary border border-gray-100 rounded-tl-none'
                 }`}>
                    {msg.text}
                 </div>
              </div>
           ))}
           {isTyping && (
              <div className="flex justify-start animate-fade-in">
                 <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150" />
                 </div>
              </div>
           )}
           <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-100">
           <div className="flex gap-2">
              <input 
                 className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-3 text-sm focus:border-primary-main outline-none transition-all placeholder:text-gray-400"
                 placeholder="Tulis pesan..."
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 autoFocus
              />
              <button 
                 onClick={handleSend}
                 disabled={!input.trim() || isTyping}
                 className="p-3 bg-primary-main text-white rounded-full shadow-lg shadow-primary-main/20 disabled:opacity-50 disabled:shadow-none active:scale-95 transition-transform"
              >
                 <Send size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export const HelpScreen: React.FC<HelpProps> = ({ onBack, onNavigate }) => {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleAccordion = (index: string) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleLinkAction = (action?: string) => {
    if (!action) return;
    switch (action) {
      case 'ASRI_AI': onNavigate(View.ASRI_AI); break;
      case 'LAPOR_TEH': onNavigate(View.LAPOR_TEH); break;
      case 'FORUM': onNavigate(View.FORUM); break;
      default: break;
    }
  };

  return (
    <div className="min-h-screen bg-cream-mid pb-24 animate-fade-in relative">
      {isChatOpen && <ChatCSModal onClose={() => setIsChatOpen(false)} />}

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-main/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 px-4 py-3 border-b border-border-soft flex items-center gap-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100 tap-active">
          <ArrowLeft className="text-text-primary" />
        </button>
        <span className="font-bold text-lg text-text-primary">Pusat Bantuan</span>
      </div>

      <div className="px-6 py-6 max-w-lg mx-auto">
        <ScrollReveal>
          <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-border-soft flex items-center justify-center mx-auto mb-4">
               <ShieldCheck size={32} className="text-primary-main" />
            </div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">Butuh Bantuan?</h1>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs mx-auto">
              Temukan jawaban cepat dan aman tentang penggunaan Pade.id. Kamu bisa membaca ini tanpa login.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-8 mb-8">
          {FAQ_DATA.map((category, catIdx) => (
            <div key={catIdx}>
              <ScrollReveal delay={catIdx * 100}>
                <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-3 px-2">
                  {category.category}
                </h3>
                <div className="space-y-3">
                  {category.items.map((item, itemIdx) => {
                    const isOpen = openIndex === `${catIdx}-${itemIdx}`;
                    return (
                      <div 
                        key={itemIdx} 
                        className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-primary-main shadow-md' : 'border-border-soft shadow-sm'}`}
                      >
                        <button 
                          onClick={() => toggleAccordion(`${catIdx}-${itemIdx}`)}
                          className="w-full flex items-center justify-between p-4 text-left tap-active"
                        >
                          <span className={`font-bold text-sm ${isOpen ? 'text-primary-main' : 'text-text-primary'}`}>
                            {item.q}
                          </span>
                          {isOpen ? <ChevronUp size={18} className="text-primary-main shrink-0" /> : <ChevronDown size={18} className="text-gray-400 shrink-0" />}
                        </button>
                        
                        <div 
                          className={`px-4 bg-gray-50 text-text-secondary text-sm leading-relaxed transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 py-4 border-t border-gray-100 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
                        >
                          <p>{item.a}</p>
                          {item.linkText && (
                            <button 
                              onClick={() => handleLinkAction(item.linkAction)}
                              className="mt-3 flex items-center gap-1 text-primary-main font-bold text-xs hover:underline tap-active"
                            >
                              {item.linkText} <ChevronDown size={12} className="-rotate-90" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>

        {/* Footer Area with Live Chat Trigger */}
        <ScrollReveal delay={400}>
          <div className="p-6 bg-gradient-to-br from-primary-main to-primary-dark rounded-2xl text-center shadow-lg text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            
            <p className="font-bold text-lg mb-2 relative z-10">Belum menemukan jawaban?</p>
            <p className="text-sm text-white/90 mb-6 relative z-10">
              Tim Admin kami siap membantu kendala teknis kamu secara langsung.
            </p>
            
            <button 
               onClick={() => setIsChatOpen(true)}
               className="w-full bg-white text-primary-dark font-bold py-3.5 rounded-xl shadow-sm hover:bg-gray-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
               <Headphones size={20} />
               Chat Admin (Live)
            </button>
          </div>
          
          <div className="mt-4 flex flex-col gap-3">
              <Button 
                onClick={() => onNavigate(View.ASRI_AI)} 
                variant="outline"
                fullWidth 
                leftIcon={<Sparkles size={16} />}
              >
                Curhat Personal dengan Asri
              </Button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};