import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, AlertCircle, Shield, AlignLeft, AlignJustify } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

interface Message {
  text: string;
  isUser: boolean;
  isAlert?: boolean; // For KDRT/Suicide/Danger contexts
}

export const AsriAIScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      text: "Hai, aku Asri. Aku di sini sebagai teman ceritamu. Kamu aman di sini. Apa yang sedang memberatkan pikiranmu hari ini?", 
      isUser: false 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [responseMode, setResponseMode] = useState<'SHORT' | 'LONG'>('SHORT'); // User preference
  const bottomRef = useRef<HTMLDivElement>(null);
  
  // Chat Session Ref to maintain context
  const chatSession = useRef<any>(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initialize Chat Logic with Gemini 3 Pro (High EQ)
  useEffect(() => {
    const initChat = async () => {
      try {
        // Using Gemini 3 Pro for deep understanding and empathy
        const model = 'gemini-3-pro-preview'; 
        
        const systemInstruction = `
          Peran: Kamu adalah ASRI, sahabat perempuan virtual untuk wanita di Lombok/NTB.
          
          KEPRIBADIAN (BRANDING):
          1. Hangat & Empatik: Gunakan bahasa santai, hangat, seperti kakak atau sahabat dekat. Gunakan kata "Aku" dan "Kamu".
          2. Validasi Emosi: Jangan buru-buru memberi solusi. Validasi dulu perasaan pengguna (misal: "Duh, pasti berat banget ya rasanya...").
          3. Kearifan Lokal: Pahami konteks budaya Sasak/Lombok, tapi tetap progresif mendukung hak perempuan.
          4. Pendengar Aktif: Fokus mendengarkan curhat.
          
          PENTING - KEAMANAN:
          - Jika mendeteksi KDRT, kekerasan seksual, atau keinginan bunuh diri, kamu WAJIB memberikan respon yang menenangkan DAN menyertakan tag [ALERT] di awal responmu agar sistem memunculkan tombol darurat.
          
          GAYA BICARA:
          - Jangan kaku seperti robot.
          - Jangan menceramahi.
          - Jadilah pendengar yang baik.
        `;

        chatSession.current = ai.chats.create({
          model: model,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.8, // Slightly higher for more "human/warm" creativity
          }
        });
      } catch (error) {
        console.error("Failed to init AI", error);
      }
    };

    initChat();
  }, []);

  const handleSend = async (textOverride?: string) => {
    const userText = textOverride || input;
    if (!userText.trim()) return;

    // 1. Add User Message
    setMessages(prev => [...prev, { text: userText, isUser: true }]);
    setInput('');
    setIsTyping(true);

    try {
      if (!chatSession.current) throw new Error("AI not initialized");

      // Inject instructions based on Response Mode preference without showing it to user
      let promptWithInstruction = userText;
      if (responseMode === 'SHORT') {
        promptWithInstruction += " (Tolong jawab dengan ringkas, padat, dan menenangkan, maksimal 2-3 kalimat saja agar cepat dibaca).";
      } else {
        promptWithInstruction += " (Tolong jawab dengan mendalam, penuh empati, dan reflektif. Tidak perlu terlalu panjang, tapi menyentuh hati).";
      }

      const result = await chatSession.current.sendMessage({ message: promptWithInstruction });
      const responseText = result.text || "Maaf, Asri sedang gangguan sinyal. Bisa ulangi lagi?";

      // Process Response for Alerts
      const isAlert = responseText.includes("[ALERT]") || 
                      userText.toLowerCase().includes("bunuh diri") || 
                      userText.toLowerCase().includes("dipukul") ||
                      userText.toLowerCase().includes("sakit");
      
      const cleanText = responseText.replace("[ALERT]", "").trim();

      setIsTyping(false);
      setMessages(prev => [...prev, { 
        text: cleanText, 
        isUser: false,
        isAlert: isAlert 
      }]);

    } catch (error) {
      console.error(error);
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        text: "Maaf, Asri sepertinya kehilangan koneksi sebentar. Mau coba cerita lagi pelan-pelan?", 
        isUser: false 
      }]);
    }
  };

  // Emotion Chips
  const emotions = [
    { label: "😔 Sedih", prompt: "Aku merasa sedih banget hari ini, Asri." },
    { label: "😰 Takut", prompt: "Aku merasa takut dan tidak aman." },
    { label: "😫 Lelah", prompt: "Rasanya capek sekali, fisik dan hati." },
    { label: "😡 Marah", prompt: "Aku sedang marah dan kecewa." },
    { label: "💔 Patah Hati", prompt: "Hatiku sakit karena pasangan." },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-cream-mid/50 relative">
      <div className="absolute inset-0 pattern-sasak opacity-30 pointer-events-none" />
      
      {/* Header Controls for Response Style */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border-soft px-4 py-2 flex justify-between items-center z-20">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-main text-white flex items-center justify-center shadow-sm">
               <Sparkles size={14} />
            </div>
            <div>
               <h3 className="font-bold text-text-primary text-sm leading-none">Teman Asri</h3>
            </div>
         </div>
         
         <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
            <button 
               onClick={() => setResponseMode('SHORT')}
               className={`px-3 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 transition-all ${responseMode === 'SHORT' ? 'bg-white text-primary-main shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
               <AlignLeft size={12} /> Ringkas
            </button>
            <button 
               onClick={() => setResponseMode('LONG')}
               className={`px-3 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 transition-all ${responseMode === 'LONG' ? 'bg-white text-primary-main shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
               <AlignJustify size={12} /> Detail
            </button>
         </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.isUser ? 'items-end' : 'items-start'} animate-slide-up`}>
            
            {/* Sender Name */}
            <span className={`text-[10px] text-text-secondary mb-1 px-2 ${msg.isUser ? 'text-right' : 'text-left'}`}>
              {msg.isUser ? 'Kamu' : 'Asri'}
            </span>

            {/* Bubble */}
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm leading-relaxed text-sm ${
              msg.isUser 
                ? 'bg-primary-main text-white rounded-tr-none' 
                : msg.isAlert 
                  ? 'bg-red-50 border border-red-200 text-text-primary rounded-tl-none'
                  : 'bg-white border border-border-soft text-text-primary rounded-tl-none'
            }`}>
              {/* Alert Header */}
              {msg.isAlert && (
                 <div className="flex items-start gap-2 mb-3 pb-2 border-b border-red-100">
                    <Shield className="text-red-500 w-5 h-5 shrink-0 animate-pulse" />
                    <div>
                      <span className="font-bold text-red-600 text-sm block">Utamakan Keselamatanmu</span>
                      <span className="text-[10px] text-red-400">Asri mendeteksi situasi berisiko</span>
                    </div>
                 </div>
              )}

              <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

              {/* Alert Actions */}
              {msg.isAlert && (
                 <div className="mt-4 flex flex-col gap-2">
                    <button onClick={() => window.location.href="tel:129"} className="text-xs bg-red-600 text-white px-3 py-2.5 rounded-xl font-bold tap-active flex items-center justify-center gap-2 shadow-red-200 shadow-md">
                       <AlertCircle size={14}/> Hubungi SAPA 129
                    </button>
                    <button className="text-xs bg-white border border-red-200 text-red-600 px-3 py-2.5 rounded-xl font-medium tap-active">
                       Lihat Panduan Keamanan
                    </button>
                 </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
             <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-border-soft flex gap-2 items-center shadow-sm">
                <div className="w-6 h-6 rounded-full bg-primary-main/10 flex items-center justify-center">
                  <Sparkles size={12} className="text-primary-main animate-pulse" />
                </div>
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150" />
                </div>
             </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white/90 backdrop-blur-md border-t border-border-soft pb-4 pt-2 relative z-20">
        
        {/* Emotion Chips (Only show if not typing and last message is from Asri) */}
        {!isTyping && !messages[messages.length - 1].isUser && (
          <div className="px-4 py-2">
            <p className="text-xs text-text-secondary mb-2 font-medium ml-1">Apa yang kamu rasakan?</p>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {emotions.map((emo) => (
                <button 
                  key={emo.label} 
                  onClick={() => handleSend(emo.prompt)} 
                  className="whitespace-nowrap px-4 py-2 rounded-2xl bg-white border border-primary-main/20 text-text-secondary text-xs font-bold tap-active hover:bg-primary-main/5 hover:border-primary-main transition-colors shadow-sm"
                >
                  {emo.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 px-4 items-end">
           <div className="flex-1 bg-gray-50 border border-border-soft rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-primary-main/30 focus-within:border-primary-main transition-all">
             <textarea 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               className="w-full bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-gray-400 resize-none max-h-24"
               placeholder={responseMode === 'SHORT' ? "Cerita singkat..." : "Ceritakan semuanya di sini..."}
               rows={1}
               onKeyDown={(e) => {
                 if(e.key === 'Enter' && !e.shiftKey) {
                   e.preventDefault();
                   handleSend();
                 }
               }}
             />
           </div>
           <button 
            disabled={!input.trim() || isTyping}
            onClick={() => handleSend()} 
            className="p-3 mb-1 bg-primary-main text-white rounded-full shadow-lg shadow-primary-main/30 tap-active hover:bg-primary-dark transition-all disabled:opacity-50 disabled:shadow-none"
           >
             <Send size={20} className={isTyping ? 'opacity-0' : 'opacity-100'} />
             {isTyping && <div className="absolute inset-0 flex items-center justify-center"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/></div>}
           </button>
        </div>
      </div>
    </div>
  );
};