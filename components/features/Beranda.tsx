import React from 'react';
import { Shield, Lock, Activity, Bot, Users, AlertCircle, ArrowRight, EyeOff, FileCheck, PhoneCall, Feather, Target, Eye, Link, Share2, ServerOff, UserCheck, ChevronRight, BookOpen } from 'lucide-react';
import { View } from '../../types';
import { motion } from 'framer-motion';

export const BerandaScreen: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } 
    }
  };

  const nameLetters = "NISKALA".split("");

  const trustBadges = [
    { icon: Link, text: "Blockchain Verified" },
    { icon: Lock, text: "End-to-End Encrypted" },
    { icon: ServerOff, text: "Zero Data Sold" },
    { icon: UserCheck, text: "Anonim Sepenuhnya" }
  ];

    const features = [
      {
        icon: Lock,
        title: 'Brankas Bukti Terenkripsi',
        description: 'Penyimpanan bukti rekaman audio real-time menggunakan teknologi blockchain. File dilindungi hash SHA-256 dan Encrypted Local Caching untuk keabsahan hukum.',
        view: View.BRANKAS_BUKTI,
        color: 'text-purple-600',
        bgHover: 'group-hover:bg-purple-500/5',
        glow: 'hover:shadow-[inset_0_0_20px_rgba(168,85,247,0.05)]'
      },
      {
        icon: Activity,
        title: 'Pemantauan Status',
        description: 'Dasbor IoT melacak baterai, sensor, & jaringan. Sistem Smart Alert memberi notifikasi dini meminimalisir risiko.',
        view: View.PEMANTAUAN_PERANGKAT,
        color: 'text-teal-600',
        bgHover: 'group-hover:bg-teal-500/5',
        glow: 'hover:shadow-[inset_0_0_20px_rgba(20,184,166,0.05)]'
      },
      {
        icon: Bot,
        title: 'Asisten Hukum AI',
        description: 'Speech-to-Text otomatis mengubah rekaman menjadi BAP Mini. Menghemat waktu korban merangkai kronologi.',
        view: View.ASISTEN_HUKUM,
        color: 'text-blue-600',
        bgHover: 'group-hover:bg-blue-500/5',
        glow: 'hover:shadow-[inset_0_0_20px_rgba(59,130,246,0.05)]'
      },
      {
        icon: Shield,
        title: 'Jaringan SOS',
        description: 'Trigger mengirim sinyal, lokasi & live audio ke kontak darurat via validasi khusus menekan false alarm.',
        view: View.JARINGAN_SOS,
        color: 'text-red-600',
        bgHover: 'group-hover:bg-red-500/5',
        glow: 'hover:shadow-[inset_0_0_20px_rgba(239,68,68,0.05)]'
      },
      {
        icon: Users,
        title: 'Ruang Pemulihan',
        description: 'Bilik bincang anonim bagi korban. Akses pelayanan konselor psikologis dan paralegal pro-bono.',
        view: View.RUANG_PEMULIHAN,
        color: 'text-amber-600',
        bgHover: 'group-hover:bg-amber-500/5',
        glow: 'hover:shadow-[inset_0_0_20px_rgba(245,158,11,0.05)]'
      },
      {
        icon: BookOpen,
        title: 'Perpustakaan Edukasi',
        description: 'Modul belajar hukum, psikologi dan hak-hak korban berbasis video edukatif dan artikel simulasi membaca.',
        view: View.EDUKASI,
        color: 'text-emerald-600',
        bgHover: 'group-hover:bg-emerald-500/5',
        glow: 'hover:shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]'
      }
    ];

  return (
    <div className="flex flex-col gap-12 py-6 relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative text-center h-[400px] md:h-[480px] flex flex-col justify-center items-center py-6 z-10 w-full max-w-[800px] mx-auto">
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
           <div className="absolute top-[20%] left-[20%] w-1 h-1 bg-primary-main rounded-full animate-pulse shadow-[0_0_10px_#E94B8A]"></div>
           <div className="absolute top-[50%] right-[30%] w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping shadow-[0_0_12px_#3B82F6]" style={{ animationDuration: '3s' }}></div>
           <div className="absolute bottom-[20%] left-[40%] w-1 h-1 bg-teal-500 rounded-full animate-pulse shadow-[0_0_10px_#14B8A6]"></div>
        </div>

        {/* Main Visal: Shield */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative mb-6 flex justify-center items-center w-16 h-16"
        >
          <motion.div 
            animate={{ rotateZ: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-primary-light/50 rounded-[40%] border border-primary-main/10 shadow-[0_0_20px_rgba(233,75,138,0.1)]"
          />
          <Lock className="w-8 h-8 text-primary-main relative z-10" />
        </motion.div>

        {/* Niskala Typography Reveal */}
        <div className="flex overflow-hidden justify-center mb-2">
          {nameLetters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ y: 50, opacity: 0, filter: 'blur(5px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.05
              }}
              className="text-[32px] md:text-[48px] font-black tracking-tight text-slate-900 drop-shadow-sm"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Tagline */}
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-[12px] md:text-[16px] text-slate-600 tracking-[0.2em] font-medium uppercase mb-4 opacity-90"
        >
          Tak Terlihat, Tak Terbantahkan
        </motion.p>
        
        {/* Paragraf */}
        <motion.p
           initial={{ opacity: 0, y: 4 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8, duration: 0.6 }}
           className="text-[14px] text-slate-600 leading-relaxed mb-6 max-w-lg px-4"
        >
           Melindungi bukti tak terbantahkan di dalam penyimpanan blockchain, memastikan korban mendapat ruang aman dalam setiap langkah hukum.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-3 w-full px-4"
        >
          <button 
            onClick={() => onNavigate(View.BRANKAS_BUKTI)}
            className="btn-primary-glass h-[44px] px-6 rounded-xl font-bold flex items-center justify-center gap-2 text-[15px] sm:w-auto w-full"
          >
            Mulai Sekarang <ArrowRight className="w-4 h-4 ml-1" />
          </button>
          <a 
            href="#problem"
            className="btn-secondary-glass h-[44px] px-6 rounded-xl font-bold flex items-center justify-center text-[15px] sm:w-auto w-full"
          >
            Pelajari Lebih Lanjut
          </a>
        </motion.div>
      </section>

      {/* 2. TRUST BAR */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="w-full max-w-[800px] mx-auto flex flex-wrap justify-center gap-2 z-10 px-4 md:px-0 mt-4 mb-8"
      >
        {trustBadges.map((badge, idx) => (
          <motion.div 
            key={idx}
            variants={itemVariants}
            className="glass-panel px-3 py-1.5 rounded-lg flex items-center gap-1.5 border-slate-200"
          >
            <badge.icon className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[11px] font-semibold tracking-wide text-slate-700">{badge.text}</span>
          </motion.div>
        ))}
      </motion.section>

      {/* 3. PROBLEM & STATS */}
      <motion.section 
        id="problem"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="scroll-mt-32 max-w-6xl mx-auto w-full z-10 px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10 w-full max-w-[800px] mx-auto">
          {/* Stat 1 */}
          <motion.div variants={itemVariants} className="glass-thick p-5 h-[100px] flex flex-col items-center justify-center text-center glass-aberration relative overflow-hidden group rounded-2xl">
            <span className="text-[36px] font-black tracking-tighter text-slate-800">92%</span>
            <span className="text-[12px] text-slate-600 font-medium">Kekerasan tak terlaporkan</span>
          </motion.div>
          {/* Stat 2 */}
          <motion.div variants={itemVariants} className="glass-thick p-5 h-[100px] flex flex-col items-center justify-center text-center glass-aberration relative overflow-hidden rounded-2xl">
            <span className="text-[36px] font-black tracking-tighter text-slate-800">7/10</span>
            <span className="text-[12px] text-slate-600 font-medium">Banyak yang kehilangan bukti</span>
          </motion.div>
          {/* Stat 3 */}
          <motion.div variants={itemVariants} className="glass-thick p-5 h-[100px] flex flex-col items-center justify-center text-center glass-aberration relative overflow-hidden rounded-2xl">
            <span className="text-[36px] font-black tracking-tighter text-slate-800">80%</span>
            <span className="text-[12px] text-slate-600 font-medium">Minim pendampingan hukum awal</span>
          </motion.div>
        </div>
        <motion.p variants={itemVariants} className="text-center text-[20px] font-medium text-slate-800 max-w-2xl mx-auto leading-relaxed">
          Kami memastikan <strong className="font-bold text-primary-main">bukti tetap abadi</strong> dan <strong className="font-bold text-primary-main">korban terlindungi</strong> sebelum jerat hukum menjemput pelaku.
        </motion.p>
      </motion.section>

      {/* 4. FITUR (FEATURES GRID) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="w-full z-10 px-4 mt-8"
      >
        <div className="flex flex-col items-center justify-center mb-8 text-center">
          <h2 className="text-[28px] font-bold tracking-tight mb-2 text-slate-900">Pusat Kendali Lintas Protokol</h2>
          <div className="w-12 h-1 bg-slate-300 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1000px] mx-auto">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              onClick={() => onNavigate(feat.view)}
              className={`glass-panel p-5 min-h-[160px] relative flex flex-col group cursor-pointer hover-glass-lift overflow-hidden ${feat.glow} ${idx === 4 ? 'md:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}
            >
              <div className={`absolute inset-0 opacity-0 ${feat.bgHover} transition-opacity duration-500`}></div>
              
              <div className="relative z-10 flex-col flex h-full">
                <feat.icon className={`w-[28px] h-[28px] mb-3 ${feat.color}`} />
                <h3 className="font-bold text-[15px] mb-1.5 text-slate-900 tracking-tight">{feat.title}</h3>
                <p className="text-[13px] text-slate-600 leading-relaxed font-medium mb-4">
                  {feat.description}
                </p>
                <div className="mt-auto flex items-center gap-1.5 text-[12px] font-bold text-slate-500 group-hover:text-primary-main transition-colors duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
                  Lihat Fitur <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. CARA KERJA (HOW IT WORKS) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
        className="w-full z-10 py-10 px-4"
      >
        <div className="flex flex-col items-center justify-center mb-10 text-center">
          <h2 className="text-[28px] font-bold tracking-tight mb-2 text-slate-900">Arsitektur Niskala</h2>
          <div className="w-12 h-1 bg-slate-300 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8 relative max-w-[1000px] mx-auto">
          {/* Connection Lines (Desktop only) */}
          <div className="hidden md:block absolute top-[28%] left-[16%] right-[16%] h-px bg-slate-200 z-0"></div>

          {[{
            num: "1", title: "Perekaman Samaran", 
            desc: "Trigger rahasia merekam audio beserta metadata tanpa antarmuka hidup."
          }, {
            num: "2", title: "Hashing Blockchain", 
            desc: "Metadata di-enkripsi dan disiarkan ke node, mengunci keaslian."
          }, {
            num: "3", title: "Bukti Absolut", 
            desc: "Draf BAP otomatis terbuat untuk APH & Paralegal."
          }].map((step, i) => (
             <motion.div variants={itemVariants} key={i} className="relative z-10 flex flex-col items-center text-center px-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[10%] text-[72px] font-black text-slate-200 pointer-events-none -z-10 leading-none">
                  {step.num}
                </div>
                
                <div className="w-12 h-12 rounded-full glass-thick flex items-center justify-center mb-4 border border-slate-200 bg-white/50">
                  <span className="text-[20px] font-bold text-slate-800">{step.num}</span>
                </div>
                
                <h3 className="font-bold text-[14px] mb-2 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 font-medium text-[12px] leading-relaxed max-w-xs">{step.desc}</p>
             </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 6. MITRA / EKOSISTEM (MARQUEE) */}
      <section className="w-full z-10 py-10 overflow-hidden flex flex-col items-center">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-5 text-center">Didukung Oleh Ekosistem Pendamping Terpercaya</p>
        <div className="w-[120%] lg:w-[150%] max-w-none glass-panel rounded-none py-4 border-x-0 flex overflow-hidden whitespace-nowrap mask-edges">
           <motion.div 
             animate={{ x: [0, -1035] }} 
             transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
             className="flex items-center gap-10 px-8 min-w-max"
           >
              {[...Array(2)].fill(["LBH APIK JAKARTA", "KOMNAS PEREMPUAN", "YAYASAN PULIH", "SAPA 129", "PBHI NASIONAL", "LBH MASYARAKAT", "INSTITUT PEREMPUAN"]).flat().map((mitra, i) => (
                <div key={i} className="flex items-center gap-2 opacity-60 mix-blend-multiply">
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span className="text-[14px] font-bold tracking-wider text-slate-800">{mitra}</span>
                </div>
              ))}
           </motion.div>
        </div>
      </section>

      {/* 7. MANIFESTO */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-[800px] mx-auto z-10 py-12 px-4"
      >
        <div className="glass-thick rounded-3xl p-8 md:p-12 text-center relative overflow-hidden bg-white/50">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
          
          <h2 className="text-[20px] md:text-[28px] font-display font-bold italic leading-tight text-slate-900">
             {["Sistem", "ini", "tidak", "memihak", "yang", "kuat.", "Sistem", "ini", "milik", "mereka", "yang", "selama", "ini", "tidak", "didengar."].map((word, i) => (
                <motion.span 
                  key={i} 
                  initial={{ opacity: 0, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="inline-block mr-1.5 lg:mr-2"
                >
                  {word}
                </motion.span>
             ))}
          </h2>
        </div>
      </motion.section>

      {/* 8. FOOTER */}
      <footer className="w-full z-10 mt-8 px-2 md:px-0">
        <div className="glass-panel border-x-0 border-b-0 rounded-b-none py-10 px-6 md:px-12 flex flex-col items-center gap-8 border-t border-slate-200">
           
           <div className="flex flex-col lg:flex-row justify-between w-full max-w-[1000px] gap-8 border-b border-slate-200/60 pb-8">
              {/* Logo */}
              <div className="flex flex-col items-start gap-2">
                 <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary-main" />
                    <span className="text-[20px] font-bold tracking-tight text-slate-900">Niskala</span>
                 </div>
                 <div className="flex items-center gap-1.5 px-3 py-1.5 glass-thick rounded-lg mt-2 text-[11px] font-semibold text-slate-600 bg-white/60 border border-slate-200">
                   <Link className="w-3 h-3 text-slate-500" /> Secured by Blockchain
                 </div>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col sm:flex-row gap-10 font-medium text-[12px] text-slate-600">
                 <div className="flex flex-col gap-2.5">
                   <h4 className="text-slate-900 font-bold mb-0.5">Platform</h4>
                   <button onClick={() => onNavigate(View.BRANKAS_BUKTI)} className="text-left hover:text-primary-main transition-colors">Brankas Bukti</button>
                   <button onClick={() => onNavigate(View.JARINGAN_SOS)} className="text-left hover:text-primary-main transition-colors">Jaringan SOS</button>
                   <button onClick={() => onNavigate(View.RUANG_PEMULIHAN)} className="text-left hover:text-primary-main transition-colors">Ruang Conseling</button>
                 </div>
                 <div className="flex flex-col gap-2.5">
                   <h4 className="text-slate-900 font-bold mb-0.5">Legal</h4>
                   <button className="text-left hover:text-primary-main transition-colors">Kebijakan Privasi</button>
                   <button className="text-left hover:text-primary-main transition-colors">Audit Smart Contract</button>
                 </div>
              </div>

              {/* Emergency */}
              <div className="flex flex-col items-start lg:items-end gap-2.5">
                <h4 className="font-bold flex items-center gap-1.5 text-slate-900 text-[14px]">
                  <PhoneCall className="w-3.5 h-3.5 text-red-500" /> Kontak Darurat Nasional
                </h4>
                <div className="text-[12px] font-medium text-slate-600 text-left lg:text-right flex flex-col gap-1">
                  <p className="text-red-600 font-bold tracking-wide">SAPA 129</p>
                  <p>Polisi 110</p>
                  <p>Ambulans 118</p>
                </div>
              </div>
           </div>

           <div className="w-full max-w-[1000px] flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-500 font-medium">
             <p className="text-center md:text-left">© 2026 Niskala: Sustainable Quality Education.</p>
             <p className="mt-1 md:mt-0 text-center md:text-right">Teknologi Berpihak Pada Kemanusiaan.</p>
           </div>
        </div>
      </footer>

      {/* Global utility CSS injection specifically for masking */}
      <style dangerouslySetInnerHTML={{__html: `
        .mask-edges {
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}} />
    </div>
  );
};
