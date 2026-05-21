import React, { useState, useEffect } from 'react';
import { View } from '../../types';
import { Clock, ChevronRight, Globe, Map, HeartPulse, BookOpen, ShieldCheck, Newspaper, ArrowLeft, Share2, MoreHorizontal } from 'lucide-react';
import { SAFE_NEWS_DATA } from '../../data/safeNews';

interface SafeModeHomeProps {
  onNavigate: (view: View) => void;
  onToggleSafeMode: () => void;
}

export const SafeModeHome: React.FC<SafeModeHomeProps> = ({ onNavigate, onToggleSafeMode }) => {
  const [safeCategory, setSafeCategory] = useState('Nasional');
  const [readingNews, setReadingNews] = useState<any | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);

  // Reset state when category changes
  useEffect(() => {
    setVisibleCount(6);
  }, [safeCategory]);

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 6);
      setLoadingMore(false);
    }, 800);
  };

  const filteredNews = SAFE_NEWS_DATA.filter(news => news.category === safeCategory || safeCategory === 'Terkini');
  const displayList = filteredNews.length > 0 ? filteredNews : SAFE_NEWS_DATA;
  const visibleNews = displayList.slice(0, visibleCount);
  const hasMore = visibleCount < displayList.length;

  const CategoryPill = ({ icon: Icon, label, active, onClick }: any) => (
    <button 
      onClick={onClick}
      className={`
        relative flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 active:scale-95 tap-active
        ${active 
          ? 'bg-white shadow-md shadow-slate-200/50 border border-slate-100 translate-y-[-2px]' 
          : 'hover:bg-white/50 border border-transparent'}
      `}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${active ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
         <Icon size={20} strokeWidth={active ? 2 : 1.5} />
      </div>
      <span className={`text-xs font-semibold tracking-wide ${active ? 'text-slate-800' : 'text-slate-500'}`}>{label}</span>
    </button>
  );

  // --- COMPONENT: NEWS DETAIL READER ---
  if (readingNews) {
    return (
      <div className="min-h-screen bg-white animate-slide-up relative font-serif">
         {/* Reader Header */}
         <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 border-b border-gray-100 px-4 py-3 flex items-center justify-between font-sans">
            <button onClick={() => setReadingNews(null)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:scale-95 transition-transform text-slate-800">
               <ArrowLeft size={24} strokeWidth={1.5} />
            </button>
            <div className="flex gap-2">
               <button className="p-2 text-slate-500 hover:bg-gray-100 rounded-full"><Share2 size={20} strokeWidth={1.5}/></button>
               <button className="p-2 text-slate-500 hover:bg-gray-100 rounded-full"><MoreHorizontal size={20} strokeWidth={1.5}/></button>
            </div>
         </div>

         {/* Article Content */}
         <div className="max-w-2xl mx-auto">
            {/* Hero Image */}
            <div className="w-full aspect-video bg-gray-200 relative">
               <img src={readingNews.image} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
            </div>

            <div className="px-5 py-6">
               {/* Meta */}
               <div className="flex items-center gap-3 mb-4 font-sans">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide rounded-full">
                     {readingNews.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                     <Clock size={12} /> {readingNews.time}
                  </span>
               </div>

               {/* Headline */}
               <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight mb-6 font-serif">
                  {readingNews.title}
               </h1>

               {/* Author/Source */}
               <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-6 font-sans">
                  <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                     <img src={`https://ui-avatars.com/api/?name=Admin+Info&background=random`} />
                  </div>
                  <div>
                     <p className="text-sm font-bold text-slate-800">Tim Redaksi</p>
                     <p className="text-xs text-slate-500">Info Hari Ini • Terverifikasi</p>
                  </div>
               </div>

               {/* Body Text */}
               <div 
                  className="prose prose-lg text-slate-700 leading-loose prose-headings:font-serif prose-headings:text-slate-900"
                  dangerouslySetInnerHTML={{ __html: readingNews.content || readingNews.excerpt }}
               />
            </div>
         </div>
      </div>
    );
  }

  // --- COMPONENT: NEWS HUB ---
  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-24 font-sans">
       
       {/* 1. SAFE HEADER (Modern Glass Control Center) */}
       <div className="pt-6 px-4 pb-2 sticky top-0 z-20 bg-[#F4F6F8]/95 backdrop-blur-sm">
          <div className="bg-white/80 backdrop-blur-xl rounded-[28px] p-5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] border border-white/60 mb-2">
             {/* Top Row: Brand & Status */}
             <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-200">
                      <Newspaper size={20} />
                   </div>
                   <div>
                      <h1 className="text-lg font-bold text-slate-800 tracking-tight font-serif leading-none">Info Hari Ini</h1>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">Berita Terpercaya</p>
                   </div>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 bg-slate-100 rounded-full border border-slate-200">
                   <ShieldCheck size={12} className="text-slate-400" />
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Aman</span>
                </div>
             </div>

             {/* Grid Menu */}
             <div className="grid grid-cols-4 gap-2 bg-slate-50/50 p-2 rounded-3xl border border-slate-100/50">
                <CategoryPill icon={Globe} label="Nasional" active={safeCategory === 'Nasional'} onClick={() => setSafeCategory('Nasional')} />
                <CategoryPill icon={Map} label="Daerah" active={safeCategory === 'Daerah'} onClick={() => setSafeCategory('Daerah')} />
                <CategoryPill icon={HeartPulse} label="Sehat" active={safeCategory === 'Kesehatan'} onClick={() => setSafeCategory('Kesehatan')} />
                <CategoryPill icon={BookOpen} label="Edukasi" active={safeCategory === 'Edukasi'} onClick={() => setSafeCategory('Edukasi')} />
             </div>
          </div>
       </div>

       {/* 2. NEWS FEED (Curated List) */}
       <div className="px-4 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2 mb-2 flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"/>
             {safeCategory} Terkini
          </h3>
          
          {visibleNews.map((news) => (
             <div 
                key={news.id} 
                onClick={() => setReadingNews(news)}
                className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] border border-slate-100 active:scale-[0.98] transition-all cursor-pointer group flex gap-4 items-start"
             >
                <div className="w-24 h-24 bg-slate-200 rounded-xl overflow-hidden shrink-0 relative">
                   <img src={news.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                   <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xl" />
                </div>
                <div className="flex-1 min-w-0 py-1">
                   <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/50">{news.category}</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10}/> {news.time}</span>
                   </div>
                   <h4 className="font-bold text-base text-slate-800 leading-snug line-clamp-2 mb-1.5 font-serif group-hover:text-blue-700 transition-colors">
                      {news.title}
                   </h4>
                   <p className="text-xs text-slate-500 line-clamp-1 truncate">
                      {news.excerpt}
                   </p>
                </div>
             </div>
          ))}

          {hasMore && (
             <div className="pt-4 pb-8">
                <button 
                   onClick={handleLoadMore}
                   disabled={loadingMore}
                   className="w-full py-4 rounded-xl text-sm font-bold text-slate-500 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                   {loadingMore ? (
                      <>
                         <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                         Memuat...
                      </>
                   ) : (
                      <>Muat Berita Lainnya <ChevronRight size={16}/></>
                   )}
                </button>
             </div>
          )}
       </div>
    </div>
  );
};
