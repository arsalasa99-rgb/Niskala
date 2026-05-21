import React, { useState, useEffect, useRef } from 'react';
import { Bot, FileText, UploadCloud, Play, Pause, FileAudio, CheckCircle, Search, Edit3, ArrowRight, ShieldCheck, Download, Lock, Loader2, Check } from 'lucide-react';

type Step = 1 | 2 | 3 | 4;

export const AsistenHukumScreen: React.FC = () => {
  const [step, setStep] = useState<Step>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [transcribing, setTranscribing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Dummy text for transcription animation
  const fullTranscript = "Pada tanggal 20 Mei, pelaku mendatangi rumah saya dalam keadaan marah. Dia mengancam akan mengambil paksa anak kami jika saya melaporkan kejadian kemarin ke polisi. Saya memiliki bukti rekaman ini.";
  const [renderedTranscript, setRenderedTranscript] = useState("");

  useEffect(() => {
    if (transcribing) {
      let i = 0;
      const t = setInterval(() => {
        setRenderedTranscript(fullTranscript.slice(0, i));
        i += 3; // speed
        if (i > fullTranscript.length) {
          clearInterval(t);
          setTranscribing(false);
        }
      }, 50);
      return () => clearInterval(t);
    }
  }, [transcribing]);

  // Audio Playback effect
  useEffect(() => {
    if (isPlaying) {
      audioIntervalRef.current = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 45) { // mock 45s audio
            setIsPlaying(false);
            clearInterval(audioIntervalRef.current!);
            return 45;
          }
          return prev + 1; // 1 second per tick
        });
      }, 1000); // 1s
    } else if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
    }
    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
  }, [isPlaying]);

  const handleStartTranscription = () => {
    setStep(2);
    setTranscribing(true);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 2500);
  };

  return (
    <div className="flex flex-col h-full gap-6 pb-20">
      <div className="flex flex-col gap-3 mb-2 p-5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <Bot className="w-8 h-8 md:w-10 md:h-10 text-primary-main drop-shadow-sm" />
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Asisten Hukum AI</h1>
        </div>
        <p className="text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed max-w-4xl">
          Hasilkan transkripsi otomatis (Speech-to-Text) dan Draf Kronologi hukum dari rekaman audio yang tervalidasi untuk keperluan BAP dan pelaporan SPKT.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between glass-panel p-4 rounded-2xl border border-slate-200 shadow-sm max-w-2xl">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`w-10 h-10 flex shrink-0 items-center justify-center rounded-xl text-sm font-extrabold shadow-sm transition-all ${step >= s ? 'bg-primary-main text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
              {s}
            </div>
            {s < 4 && <div className={`w-full h-1.5 mx-2 md:mx-4 rounded-full transition-all ${step > s ? 'bg-primary-main' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Panel: Audio & Transcript */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4 min-h-[400px]">
          <div className="glass-panel border border-slate-200 rounded-3xl p-5 md:p-6 flex flex-col shadow-sm h-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-3xl" />
            <h3 className="font-extrabold mb-6 flex items-center gap-2 text-slate-800 relative z-10"><FileAudio className="w-5 h-5 text-primary-main" /> Sumber Audio (Brankas Bukti)</h3>
            
            {step === 1 ? (
              <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-2xl bg-white/50 hover:bg-white transition-all min-h-[250px] shadow-sm relative z-10 group px-4 text-center">
                <UploadCloud className="w-16 h-16 text-primary-main/40 group-hover:text-primary-main group-hover:scale-110 transition-all mb-4" />
                <p className="font-extrabold text-slate-700">Pilih dari Brankas Bukti Tersinkronisasi</p>
                <p className="text-[13px] font-medium text-slate-500 mt-2">Pilih rekaman yang telah tervalidasi blockchain.</p>
                <button onClick={handleStartTranscription} className="mt-8 px-6 py-3 md:px-8 md:py-3.5 bg-primary-main text-white font-extrabold rounded-xl hover:bg-rose-600 shadow-md active:scale-95 transition-all text-sm md:text-[15px]">
                  Pilih File & Mulai Analisis
                </button>
              </div>
            ) : (
              <div className="space-y-6 relative z-10 flex flex-col h-full min-h-[350px]">
                <div className="w-full bg-white rounded-2xl border border-slate-200 flex items-center p-4 gap-4 shadow-sm">
                  <button onClick={() => setIsPlaying(!isPlaying)} className="w-12 h-12 bg-primary-main rounded-full flex items-center justify-center hover:bg-rose-600 shadow-md transition-all shrink-0 active:scale-95 text-white">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                  </button>
                  <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner relative">
                    <div className="absolute inset-y-0 left-0 bg-primary-main transition-all duration-300" style={{ width: `${(audioProgress / 45) * 100}%` }} />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 shrink-0">00:{audioProgress.toString().padStart(2, '0')} / 00:45</span>
                </div>
                
                <h4 className="font-extrabold text-[14px] text-slate-700 mt-2 border-b border-slate-200/50 pb-3 flex items-center gap-2">
                  <Bot className="w-4 h-4 text-primary-main" /> Transkrip Otomatis (Speech-to-Text)
                </h4>
                
                <div className="bg-white/80 p-5 rounded-2xl border border-slate-200 shadow-inner flex-1 overflow-y-auto relative min-h-[200px]">
                  {transcribing ? (
                    <p className="text-slate-700 leading-relaxed font-serif text-[15px] md:text-lg animate-pulse">{renderedTranscript}<span className="inline-block w-2 h-5 bg-primary-main ml-1 font-sans" /></p>
                  ) : (
                    <p className="text-slate-800 leading-relaxed font-serif text-[15px] md:text-lg">
                      Pada <span className="bg-amber-100 text-amber-900 border border-amber-200 px-1.5 py-0.5 rounded font-medium shadow-sm">tanggal 20 Mei</span>, <span className="bg-red-100 text-red-900 border border-red-200 px-1.5 py-0.5 rounded font-medium shadow-sm">pelaku mendatangi rumah saya dalam keadaan marah</span>. Dia <span className="bg-red-100 text-red-900 border border-red-200 px-1.5 py-0.5 rounded font-medium shadow-sm">mengancam akan mengambil paksa anak kami</span> jika saya melaporkan kejadian kemarin ke polisi. Saya memiliki bukti rekaman ini.
                    </p>
                  )}
                  {step === 2 && !transcribing && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center w-full px-4 mt-6">
                       <button onClick={() => setStep(3)} className="px-6 py-3.5 bg-emerald-50 text-emerald-700 border-2 border-emerald-200 font-extrabold rounded-xl flex items-center gap-2 hover:bg-emerald-100 hover:border-emerald-300 shadow-sm transition-all group active:scale-95 text-sm">
                         Ekstrak ke Draf Hukum (BAP Mini) <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                       </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Legal Draft */}
        <div className={`w-full lg:w-1/2 bg-[#f8f9fa] border border-slate-200 rounded-3xl flex flex-col overflow-hidden transition-all duration-700 shadow-md ${step >= 3 ? 'opacity-100 translate-y-0 h-auto min-h-[500px]' : 'opacity-20 translate-y-4 pointer-events-none h-[500px]'}`}>
          <div className="bg-slate-800 p-4 md:p-5 flex justify-between items-center text-white shrink-0">
            <h3 className="font-extrabold flex items-center gap-2 tracking-wide text-sm md:text-[15px]"><FileText className="w-4 h-4 md:w-5 md:h-5 text-slate-300" /> DRAF KRONOLOGI / BAP MINI</h3>
            {step === 4 && <span className="text-[10px] md:text-xs bg-emerald-400 text-emerald-950 px-2 md:px-3 py-1 rounded-full font-black tracking-wider border border-emerald-300 shadow-sm">SPKT READY</span>}
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 md:p-8 text-slate-900 font-serif relative">
            {step >= 3 && (
              <div className="space-y-6">
                <div className="text-center font-bold mb-6 md:mb-8">
                  <h4 className="uppercase underline underline-offset-4 mb-2 text-[15px] md:text-lg">Kronologi Kejadian Tempus Delicti</h4>
                </div>

                <div className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-sm text-[13px] md:text-sm">
                  <p className="flex justify-between border-b border-dashed border-slate-300 pb-2">
                    <strong className="text-slate-600">Identitas Pelapor:</strong> 
                    <span className="font-mono bg-slate-200 px-2 py-0.5 rounded text-[12px] font-bold">[Anonim / ID: 8943-XX]</span>
                  </p>
                  <p className="flex justify-between border-b border-dashed border-slate-300 pb-2">
                    <strong className="text-slate-600">Waktu Kejadian:</strong> 
                    <span>20 Mei 2026</span>
                  </p>
                  <p className="flex justify-between">
                    <strong className="text-slate-600">Lokasi Kejadian:</strong> 
                    <span className="text-right">Kediaman Pelapor</span>
                  </p>
                </div>

                <div>
                  <h5 className="font-bold mb-3 text-slate-700 uppercase tracking-widest text-[11px] md:text-xs">Uraian Singkat Kejadian:</h5>
                  <div className="p-4 md:p-5 border border-slate-300 rounded-xl bg-white font-serif leading-relaxed text-slate-800 text-[14px] md:text-[16px] shadow-sm">
                    Bahwa pada waktu dan tempat tersebut di atas, terduga pelaku mendatangi kediaman pelapor. Terduga pelaku menunjukkan sikap agresif (marah) dan memberikan ancaman verbal berupa "mengambil paksa anak" apabila pelapor menempuh jalur hukum terkait insiden sebelumnya.
                  </div>
                </div>

                <div>
                  <h5 className="font-bold mb-3 text-slate-700 uppercase tracking-widest text-[11px] md:text-xs">Alat Bukti Digital (Terlampir):</h5>
                  <ul className="list-none p-3 md:p-4 bg-slate-800 text-slate-300 rounded-xl font-mono space-y-2 text-[11px] md:text-sm shadow-inner overflow-x-auto">
                    <li className="flex items-center gap-2"><FileAudio className="w-3.5 h-3.5 text-primary-main shrink-0" /> REC_20260521_1045.wav</li>
                    <li className="flex items-center gap-2 text-slate-400"><Lock className="w-3 h-3 shrink-0" /> SHA-256: 8f43434664...</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-50 border-t border-slate-200 p-4 md:p-5 shrink-0 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
            {step === 3 && (
              <>
                <button className="w-full md:w-auto text-[13px] font-bold text-slate-500 flex items-center justify-center gap-2 hover:text-slate-800 border border-slate-200 bg-white hover:bg-slate-100 px-4 py-3 rounded-xl transition-all shadow-sm"><Edit3 className="w-4 h-4" /> Edit Manual</button>
                <button onClick={() => setStep(4)} className="w-full md:w-auto px-6 py-3 bg-slate-900 text-white font-extrabold rounded-xl hover:bg-black shadow-md transition-all active:scale-95 text-[14px]">Setup SPKT Gateway</button>
              </>
            )}
            
            {step === 4 && (
              <div className="w-full flex justify-between items-center gap-2 md:gap-4 flex-col md:flex-row">
                <div className="flex flex-row md:flex-col gap-2 md:gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200">
                   <div className="flex items-center gap-1.5 whitespace-nowrap"><ShieldCheck className="w-3.5 h-3.5" /> Struktur Surat Valid</div>
                   <div className="flex items-center gap-1.5 whitespace-nowrap"><ShieldCheck className="w-3.5 h-3.5" /> Bukti Hash Terlampir</div>
                </div>
                <button 
                  onClick={handleExport}
                  disabled={isExporting}
                  className={`w-full md:w-auto px-6 py-3.5 font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 shadow-md text-[13px] md:text-[14px] ${
                    exportSuccess 
                       ? 'bg-emerald-500 text-white border-transparent'
                       : 'bg-primary-main text-white hover:bg-rose-600 active:scale-95'
                  }`}
                >
                  {isExporting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Sedang Mengekspor...</>
                  ) : exportSuccess ? (
                    <><Check className="w-4 h-4" /> BAP Tersimpan</>
                  ) : (
                    <><Download className="w-4 h-4" /> Ekspor BAP Terenkripsi</>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
