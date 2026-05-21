import React, { useState, useEffect, useRef } from 'react';
import { Lock, FileAudio, MapPin, CheckCircle, Clock, Shield, Upload, Wifi, WifiOff, FileText, Download, Play, Pause, Loader2 } from 'lucide-react';

type Tab = 'REALTIME' | 'CACHE' | 'AUDIT';

export const BrankasBuktiScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('REALTIME');
  const [selectedFile, setSelectedFile] = useState<number | null>(1);
  const [isOffline, setIsOffline] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Audio simulation
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Verification simulation
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedStatus, setVerifiedStatus] = useState(false);

  // Export simulation
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const mockFiles = [
    { id: 1, name: 'REC_20260521_1045.wav', time: '21 Mei 2026, 10:45', coords: '-6.200000, 106.816666', status: 'Verified', hash: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4', duration: 296 },
    { id: 2, name: 'REC_20260520_2210.wav', time: '20 Mei 2026, 22:10', coords: '-6.202312, 106.814122', status: 'Verified', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', duration: 120 },
    { id: 3, name: 'REC_20260515_0830.wav', time: '15 Mei 2026, 08:30', coords: '-6.198321, 106.821331', status: 'Pending Sync', hash: 'Pending...', duration: 45 },
  ];

  const auditLogs = [
    { id: 1, action: 'File Verified on Blockchain', item: 'REC_20260521_1045.wav', timestamp: '21 Mei 2026, 10:46:12', status: 'success' },
    { id: 2, action: 'File Cached Locally', item: 'REC_20260521_1045.wav', timestamp: '21 Mei 2026, 10:45:00', status: 'info' },
    { id: 3, action: 'Recording Started', item: 'REC_20260521_1045.wav', timestamp: '21 Mei 2026, 10:43:10', status: 'info' }
  ];

  // Auto-sync simulation when going back online from 'CACHE' tab
  useEffect(() => {
    if (!isOffline && activeTab === 'CACHE') {
      setSyncing(true);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setSyncing(false);
            return 100;
          }
          return prev + 10;
        });
      }, 300);
      return () => clearInterval(interval);
    } else {
      setUploadProgress(0);
      setSyncing(false);
    }
  }, [isOffline, activeTab]);

  // Audio Playback effect
  useEffect(() => {
    if (isPlaying) {
      audioIntervalRef.current = setInterval(() => {
        setAudioProgress(prev => {
          const selectedFileData = mockFiles.find(f => f.id === selectedFile);
          const duration = selectedFileData ? selectedFileData.duration : 100;
          if (prev >= duration) {
            setIsPlaying(false);
            clearInterval(audioIntervalRef.current!);
            return duration;
          }
          return prev + 1; // 1 second per tick
        });
      }, 100); // sped up for demo purposes
    } else if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
    }
    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
  }, [isPlaying, selectedFile]);

  // Reset states when changing file
  useEffect(() => {
    setIsPlaying(false);
    setAudioProgress(0);
    setIsVerifying(false);
    setVerifiedStatus(false);
  }, [selectedFile]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentFileDuration = mockFiles.find(f => f.id === selectedFile)?.duration || 100;

  const handleVerify = () => {
    if (verifiedStatus) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerifiedStatus(true);
    }, 2500);
  };

  const handleExport = () => {
    setIsExporting(true);
    setExportSuccess(false);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 3000);
  };

  return (
    <div className="flex flex-col h-full gap-6 pb-20">
      <div className="flex flex-col gap-3 mb-2 p-5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <Lock className="w-8 h-8 md:w-10 md:h-10 text-primary-main drop-shadow-sm" />
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Brankas Bukti Terenkripsi</h1>
        </div>
        <p className="text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed max-w-4xl">
          Simpan bukti rekaman otomatis dengan integrasi blockchain, timestamp, hash SHA-256 dan auto-sync saat tanpa koneksi.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap lg:flex-nowrap bg-white/60 backdrop-blur border border-white/50 rounded-xl p-1 w-full max-w-lg shadow-sm">
        {(['REALTIME', 'CACHE', 'AUDIT'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-[13px] font-bold rounded-lg transition-all whitespace-nowrap px-2 ${
              activeTab === tab ? 'bg-primary-main text-white shadow-md' : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            {tab === 'REALTIME' ? 'Unggahan Real-Time' : tab === 'CACHE' ? 'Encrypted Cache' : 'Audit Trail'}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Panel */}
        <div className="w-full lg:w-1/2 min-h-[400px] glass-panel border border-slate-200 rounded-3xl overflow-hidden flex flex-col shadow-sm">
          <div className="p-4 border-b border-slate-200/50 bg-slate-50/50 font-extrabold text-slate-800 text-[14px]">
            {activeTab === 'REALTIME' && 'Daftar Bukti Tersimpan (SHA-256)'}
            {activeTab === 'CACHE' && 'Status Koneksi & Local Caching'}
            {activeTab === 'AUDIT' && 'Riwayat Aktivitas & Ekspor'}
          </div>
          <div className="flex-1 overflow-y-auto p-3 max-h-[500px]">
            {activeTab === 'REALTIME' && (
              <div className="space-y-3">
                {mockFiles.map(file => (
                  <div 
                    key={file.id} 
                    onClick={() => setSelectedFile(file.id)}
                    className={`p-4 rounded-xl cursor-pointer border transition-all ${
                      selectedFile === file.id ? 'bg-white border-primary-main shadow-md' : 'bg-slate-50/50 border-slate-200 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2.5 rounded-xl ${selectedFile === file.id ? 'bg-primary-main/10 text-primary-main' : 'bg-slate-200/50 text-slate-500'}`}>
                        <FileAudio className="w-5 h-5" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="font-bold text-[14px] text-slate-900 truncate">{file.name}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-[12px] font-semibold text-slate-500">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{file.time}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />Geo</span>
                        </div>
                      </div>
                      {file.status === 'Verified' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Clock className="w-5 h-5 text-amber-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'CACHE' && (
              <div className="flex flex-col items-center justify-center p-8 text-center min-h-[300px] space-y-6">
                <button 
                  onClick={() => setIsOffline(!isOffline)}
                  className={`p-5 rounded-full transition-all shadow-md group ${isOffline ? 'bg-red-50 text-red-500 border border-red-200 hover:bg-red-100' : 'bg-emerald-50 text-emerald-500 border border-emerald-200 hover:bg-emerald-100'}`}
                >
                  {isOffline ? <WifiOff className="w-10 h-10 group-active:scale-95 transition-transform" /> : <Wifi className="w-10 h-10 group-active:scale-95 transition-transform" />}
                </button>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{isOffline ? 'Blank Spot Terdeteksi' : 'Koneksi Stabil'}</h3>
                  <p className="text-[13px] text-slate-600 font-medium mt-2 leading-relaxed max-w-sm">
                    {isOffline ? 'Sistem beralih ke Encrypted Local Caching. Bukti aman di memori HP korban menunggu koneksi.' : 'Sistem terhubung ke jaringan desentralisasi Niskala. Auto-sync aktif. Tekan icon WiFi untuk simulasi offline.'}
                  </p>
                </div>
                
                {isOffline && (
                  <div className="w-full bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center justify-between animate-pulse shadow-[0_4px_12px_rgba(245,158,11,0.1)]">
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-amber-600" />
                      <span className="font-bold text-[14px] text-amber-900">1 File Tertahan (Encrypted)</span>
                    </div>
                    <span className="text-[12px] font-bold text-amber-700 bg-amber-200/50 px-2 py-1 rounded-md">Menunggu sinyal...</span>
                  </div>
                )}

                {syncing && (
                  <div className="w-full text-left bg-white p-4 rounded-xl border border-slate-200 shadow-md">
                    <div className="flex justify-between text-[12px] font-bold mb-2 text-slate-700">
                      <span className="text-primary-main flex items-center gap-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Auto-syncing to Blockchain...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-primary-main transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  </div>
                )}

                {!isOffline && !syncing && (
                   <div className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3 shadow-inner">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <span className="font-bold text-[13px] text-slate-700">Semua local cache telah sinkron dengan blockchain.</span>
                   </div>
                )}
              </div>
            )}

            {activeTab === 'AUDIT' && (
              <div className="space-y-4 p-4 relative min-h-[300px]">
                <div className="absolute left-6 top-8 bottom-8 w-px bg-slate-200" />
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex gap-4 relative z-10">
                    <div className={`w-4 h-4 mt-1.5 rounded-full border-[3px] border-white shadow-sm ${log.status === 'success' ? 'bg-emerald-500' : 'bg-primary-main'}`} />
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex-1 hover:shadow-md transition-shadow">
                      <p className="text-[14px] font-bold text-slate-800">{log.action}</p>
                      <p className="text-[12px] font-medium text-slate-500 mt-1">{log.item}</p>
                      <p className="text-[11px] text-slate-500 mt-2 font-mono font-bold bg-slate-50 px-2 py-1 rounded inline-block">{log.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Details */}
        <div className="w-full lg:w-1/2 min-h-[400px] glass-panel border border-slate-200 rounded-3xl p-5 md:p-6 flex flex-col items-center text-center relative shadow-sm">
          {activeTab === 'REALTIME' && selectedFile ? (
            <div className="w-full h-full flex flex-col text-left space-y-5">
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="p-3 bg-primary-main/10 rounded-xl">
                  <FileAudio className="w-7 h-7 text-primary-main" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[16px] text-slate-900">{mockFiles.find(f => f.id === selectedFile)?.name}</h3>
                  <span className="px-2.5 py-1 mt-1.5 inline-block text-[11px] font-bold rounded-md bg-emerald-100 text-emerald-700 border border-emerald-200">
                    Blockchain Verified
                  </span>
                </div>
              </div>

              <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-200 space-y-3 shadow-inner">
                <div className="flex justify-between items-center text-[13px]">
                  <span className="text-slate-500 font-bold">Waktu Rekam</span>
                  <span className="font-mono font-bold text-slate-800">{mockFiles.find(f => f.id === selectedFile)?.time}</span>
                </div>
                <div className="flex justify-between items-center text-[13px] border-t border-slate-200/60 pt-3">
                  <span className="text-slate-500 font-bold">Koordinat Geo</span>
                  <span className="font-mono font-bold text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary-main" /> {mockFiles.find(f => f.id === selectedFile)?.coords}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider pl-1">SHA-256 Hash Signature</span>
                <div className="p-3.5 bg-slate-100 rounded-xl border border-slate-200 shadow-inner overflow-x-auto text-[11px] font-mono font-bold text-slate-600 whitespace-nowrap no-scrollbar">
                  {mockFiles.find(f => f.id === selectedFile)?.hash}
                </div>
              </div>

              {/* Audio Player Simulated */}
              <div className="w-full bg-white rounded-xl flex flex-col p-4 border border-slate-200 shadow-sm">
                  <div className="flex items-center mb-3 text-[12px] font-bold text-slate-500 justify-between">
                     <span>Audio Recording</span>
                     <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700">WAV / 256kbps</span>
                  </div>
                  <div className="flex items-center max-w-full">
                    <button 
                       onClick={togglePlay}
                       className="w-10 h-10 rounded-full bg-primary-main flex-shrink-0 shadow-md cursor-pointer flex items-center justify-center hover:bg-rose-500 active:scale-95 transition-all text-white"
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                    </button>
                    <div className="flex-1 mx-4 h-2 bg-slate-100 rounded-full overflow-hidden shadow-inner relative">
                       <div className="absolute inset-y-0 left-0 bg-primary-main transition-all duration-100" style={{ width: `${(audioProgress / currentFileDuration) * 100}%` }} />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-500 min-w-[70px] text-right text-nowrap">
                       {formatTime(audioProgress)} / {formatTime(currentFileDuration)}
                    </span>
                  </div>
              </div>

              <div className="mt-auto pt-4">
                <button 
                  onClick={handleVerify}
                  disabled={isVerifying || verifiedStatus}
                  className={`w-full py-3.5 border-2 rounded-xl font-extrabold flex items-center justify-center gap-2 transition-all shadow-sm text-[14px] ${
                    verifiedStatus 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                      : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700'
                  }`}
                >
                  {isVerifying ? (
                    <><Loader2 className="w-4 h-4 animate-spin text-primary-main" /> Memverifikasi hash node...</>
                  ) : verifiedStatus ? (
                    <><CheckCircle className="w-5 h-5 text-emerald-500" /> Integritas Data Valid</>
                  ) : (
                    <><Shield className="w-5 h-5 text-emerald-500" /> Verifikasi Integritas Data</>
                  )}
                </button>
              </div>
            </div>
          ) : activeTab === 'AUDIT' ? (
             <div className="w-full h-full flex flex-col justify-center items-center text-center space-y-6 text-slate-600">
                <div className="p-6 bg-white rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 relative">
                  {isExporting && <div className="absolute inset-0 rounded-full border-4 border-primary-main/20 border-t-primary-main animate-spin" />}
                  <FileText className="w-14 h-14 text-primary-main" />
                </div>
                <div className="max-w-xs space-y-2">
                   <h3 className="text-[18px] font-bold text-slate-900">Ekspor Audit Trail</h3>
                   <p className="text-[13px] font-medium leading-relaxed">Ekspor log audit dan BAP Mini sebagai dokumen PDF resmi untuk keperluan pelaporan.</p>
                </div>
                <button 
                   onClick={handleExport}
                   disabled={isExporting}
                   className={`px-6 py-3.5 font-extrabold rounded-xl flex items-center gap-2.5 transition-all shadow-md text-[14px] ${
                     exportSuccess 
                        ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                        : 'bg-primary-main text-white hover:bg-rose-600 active:scale-95'
                   }`}
                >
                  {isExporting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Menyiapkan PDF...</>
                  ) : exportSuccess ? (
                    <><CheckCircle className="w-4 h-4" /> Berhasil Diunduh</>
                  ) : (
                    <><Download className="w-4 h-4" /> Ekspor BAP Mini (PDF)</>
                  )}
                </button>
             </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400 h-full font-medium">
              <Shield className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-[14px]">Pilih file atau tab untuk melihat detail keamanan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

