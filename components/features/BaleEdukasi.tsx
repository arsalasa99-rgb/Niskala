import React, { useState, useEffect } from 'react';
import { Play, Search, Filter, ThumbsUp, Share2, Bookmark, ChevronDown, BookOpen, ArrowLeft } from 'lucide-react';
import { Button } from '../Button';
import { LOGO_URL } from '../../constants';
import { EDU_DATA } from '../../data/education';
import { EducationMaterial } from '../../types';

export const BaleEdukasiScreen: React.FC = () => {
  const [viewState, setViewState] = useState<'BROWSE' | 'WATCH'>('BROWSE');
  const [activeModule, setActiveModule] = useState<EducationMaterial | null>(null);
  const [scrollY, setScrollY] = useState(0);
  
  // Independent Local Data State
  const [modules, setModules] = useState<EducationMaterial[]>(EDU_DATA);

  // Independent Filtering & Search State
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);

  // Filter Logic specific to Education
  const filteredModules = modules.filter(module => {
    const matchesCategory = activeCategory === 'Semua' || module.category === activeCategory;
    const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          module.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayModules = filteredModules.slice(0, visibleCount);
  const hasMore = visibleCount < filteredModules.length;

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 5);
      setIsLoading(false);
    }, 600);
  };

  const handleCategoryChange = (cat: string) => {
    setIsLoading(true);
    setActiveCategory(cat);
    setVisibleCount(5);
    setTimeout(() => setIsLoading(false), 300);
  };

  const handleLike = (id: number) => {
     setModules(prev => prev.map(m => m.id === id ? { ...m, likes_count: m.is_liked ? m.likes_count - 1 : m.likes_count + 1, is_liked: !m.is_liked } : m));
     if(activeModule && activeModule.id === id) {
        setActiveModule(prev => prev ? ({ ...prev, likes_count: prev.is_liked ? prev.likes_count - 1 : prev.likes_count + 1, is_liked: !prev.is_liked }) : null);
     }
  };

  const handleSave = (id: number) => {
     setModules(prev => prev.map(m => m.id === id ? { ...m, is_saved: !m.is_saved } : m));
     if(activeModule && activeModule.id === id) {
        setActiveModule(prev => prev ? ({ ...prev, is_saved: !prev.is_saved }) : null);
     }
  };

  // --- SUB COMPONENTS ---

  const Header = () => {
    const isScrolled = scrollY > 20;
    return (
      <div className={`sticky top-0 z-30 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="px-4 flex items-center gap-3">
           <div className={`flex-1 transition-all duration-300 ${isScrolled ? 'bg-gray-100' : 'bg-white shadow-md'} rounded-full flex items-center px-4 py-2 border border-transparent focus-within:ring-2 focus-within:ring-primary-main/20 ${!isScrolled && 'border-gray-100'}`}>
              <Search className="w-5 h-5 text-gray-400 mr-2" />
              <input 
                placeholder="Cari topik, hukum, kesehatan..." 
                className="bg-transparent outline-none w-full text-sm text-text-primary placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
        </div>
      </div>
    );
  };

  const CategorySlider = () => (
    <div className="flex overflow-x-auto gap-2 px-4 pb-6 no-scrollbar sticky top-[60px] z-20 bg-white/50 backdrop-blur-sm py-2">
       {['Semua', 'Hukum', 'Kesehatan', 'Agama', 'Pengasuhan', 'Ekonomi', 'Teknologi', 'Psikologi'].map((cat, i) => (
         <button 
           key={cat} 
           onClick={() => handleCategoryChange(cat)}
           className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-all tap-active ${
             activeCategory === cat
             ? 'bg-primary-main text-white shadow-md transform scale-105' 
             : 'bg-white border border-gray-200 text-text-primary hover:bg-gray-50'
           }`}
         >
            {cat}
         </button>
       ))}
    </div>
  );

  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-fade-in">
      <div className="relative mb-4">
        {/* Background Logo Watermark */}
        <img src={LOGO_URL} className="w-20 h-20 opacity-10 grayscale absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" alt="" />
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center relative z-10 text-gray-400">
            <BookOpen size={32} />
        </div>
      </div>
      <h3 className="font-bold text-text-primary mb-2">Belum Ada Konten</h3>
      <p className="text-sm text-text-secondary mb-6">
        Maaf, kami belum menemukan modul untuk kategori "{activeCategory}" atau pencarian "{searchQuery}".
      </p>
      <Button variant="outline" onClick={() => { setActiveCategory('Semua'); setSearchQuery(''); }}>
        Lihat Semua Modul
      </Button>
    </div>
  );

  const WatchView = ({ module }: { module: EducationMaterial }) => {
     const [playing, setPlaying] = useState(false);
     const [isDescExpanded, setIsDescExpanded] = useState(true);
     const [readProgress, setReadProgress] = useState(0);

     useEffect(() => {
       if (module.type === 'ARTICLE') {
         const handleScroll = () => {
           const element = document.getElementById('article-content');
           if (element) {
             const totalHeight = element.scrollHeight - window.innerHeight;
             const progress = (window.scrollY / totalHeight) * 100;
             setReadProgress(Math.min(100, Math.max(0, progress)));
           }
         };
         window.addEventListener('scroll', handleScroll);
         return () => window.removeEventListener('scroll', handleScroll);
       }
     }, [module.type]);

     return (
       <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-fade-in" id="article-content">
          {module.type === 'VIDEO' ? (
            <div className="sticky top-0 w-full aspect-video bg-black z-40 shadow-xl">
               <div className="relative w-full h-full flex items-center justify-center group">
                  <img 
                    src={module.thumbnail_url} 
                    className={`w-full h-full object-cover transition-opacity duration-500 ${playing ? 'opacity-0' : 'opacity-100'}`} 
                  />
                  
                  {!playing && (
                     <button 
                       onClick={() => setPlaying(true)}
                       className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/30 backdrop-blur-[2px]"
                     >
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50 shadow-2xl hover:scale-110 transition-transform">
                           <Play className="w-7 h-7 text-white ml-1 fill-white" />
                        </div>
                     </button>
                  )}
                  
                  {playing && (
                     <div className="absolute inset-0 flex items-center justify-center text-white bg-black">
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-8 h-8 border-4 border-primary-main border-t-transparent rounded-full animate-spin"></div>
                          <p className="animate-pulse text-sm font-medium">Memuat Video Simulasi...</p>
                        </div>
                     </div>
                  )}

                  <button 
                    onClick={() => setViewState('BROWSE')} 
                    className="absolute top-4 left-4 p-2 bg-black/40 rounded-full text-white backdrop-blur-sm active:scale-90 transition-transform hover:bg-black/60 z-20"
                  >
                     <ArrowLeft size={24} strokeWidth={2.5} />
                  </button>
               </div>
               <div className="h-1 bg-gray-800 w-full relative">
                  <div className="h-full bg-primary-main md:w-1/3 w-1/4 absolute top-0 left-0" />
               </div>
            </div>
          ) : (
            <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
              <button 
                onClick={() => setViewState('BROWSE')} 
                className="p-2 -ml-2 bg-white rounded-full text-gray-700 active:scale-90 transition-transform"
              >
                 <ArrowLeft size={22} strokeWidth={2.5} />
              </button>
              <div className="flex items-center gap-2">
                 <button onClick={() => handleSave(module.id)} className={`${module.is_saved ? 'text-primary-main' : 'text-gray-400'}`}>
                   <Bookmark size={20} className={module.is_saved ? 'fill-current' : ''} />
                 </button>
              </div>
              <div className="absolute bottom-0 left-0 h-[3px] bg-primary-main" style={{ width: `${readProgress}%` }} />
            </div>
          )}

          <div className="p-4 md:px-8 space-y-6 max-w-3xl mx-auto">
             <div className="animate-slide-up mt-2">
                {module.type === 'ARTICLE' && (
                  <div className="mb-6 rounded-2xl overflow-hidden aspect-video shadow-md">
                     <img src={module.thumbnail_url} className="w-full h-full object-cover" />
                  </div>
                )}
                
                <h1 className="text-xl md:text-2xl font-bold text-text-primary leading-tight mb-3 font-serif">{module.title}</h1>
                <div className="flex text-xs text-text-secondary gap-3 mb-5 font-mono">
                   <span>{module.views_count} views</span>
                   <span>•</span>
                   <span>{module.duration}</span>
                   <span>•</span>
                   <span>{module.type === 'ARTICLE' ? 'Artikel' : 'Video'}</span>
                </div>
                
                <div className="flex justify-between items-center border-y border-gray-100 py-4 my-2">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                         <img src={`https://ui-avatars.com/api/?name=${module.author_name}&background=random`} />
                      </div>
                      <div>
                         <p className="font-bold text-sm text-text-primary">{module.author_name}</p>
                         <p className="text-[10px] text-text-secondary">Official Partner Niskala</p>
                      </div>
                   </div>
                   <Button size="sm" className="!rounded-full !px-5 !py-1.5 h-9 text-xs">Ikuti</Button>
                </div>
             </div>

             {module.type === 'VIDEO' && (
               <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
                  <button 
                    onClick={() => handleLike(module.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all active:scale-95 ${module.is_liked ? 'bg-primary-main text-white' : 'bg-gray-100 text-text-primary'}`}
                  >
                     <ThumbsUp size={16} className={module.is_liked ? 'fill-white' : ''}/> {module.is_liked ? 'Disukai' : 'Suka'} ({module.likes_count})
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-xs font-bold text-text-primary active:scale-95 transition-transform">
                     <Share2 size={16} /> Bagikan
                  </button>
                  <button 
                     onClick={() => handleSave(module.id)}
                     className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all active:scale-95 ${module.is_saved ? 'bg-primary-main text-white' : 'bg-gray-100 text-text-primary'}`}
                  >
                     <Bookmark size={16} className={module.is_saved ? 'fill-white' : ''} /> {module.is_saved ? 'Disimpan' : 'Simpan'}
                  </button>
               </div>
             )}

             {/* Description Section with Rich Content */}
             <div className={`${module.type === 'ARTICLE' ? 'bg-white font-serif text-[15px]' : 'bg-gray-50 p-4 rounded-xl text-sm border border-gray-100'} text-text-primary leading-loose transition-all`}>
                {module.type !== 'ARTICLE' && <p className="font-bold mb-3 text-base">Detail Lengkap</p>}
                
                <div 
                   className={`relative overflow-hidden transition-all duration-500 ease-in-out ${isDescExpanded || module.type === 'ARTICLE' ? 'max-h-full' : 'max-h-[6em]'}`}
                >
                   {/* Render the unique HTML content from data */}
                   {module.type === 'ARTICLE' ? (
                     <div className="prose prose-slate prose-img:rounded-xl max-w-none text-[15px] md:text-base leading-relaxed tracking-wide text-slate-800"
                          dangerouslySetInnerHTML={{ __html: module.detailed_content || module.summary }} />
                   ) : (
                     <div 
                        className="text-xs text-text-secondary leading-loose space-y-4"
                        dangerouslySetInnerHTML={{ __html: module.detailed_content || module.summary }}
                     />
                   )}
                   
                   {!isDescExpanded && module.type !== 'ARTICLE' && (
                      <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-gray-50 to-transparent" />
                   )}
                </div>
                
                {module.type !== 'ARTICLE' && (
                  <button 
                     onClick={() => setIsDescExpanded(!isDescExpanded)}
                     className="text-primary-main font-bold text-xs mt-3 tap-active hover:underline"
                  >
                     {isDescExpanded ? 'Lebih sedikit' : '...Selengkapnya'}
                  </button>
                )}
             </div>
             
             {module.type === 'ARTICLE' && (
               <div className="flex gap-3 justify-center py-6 border-t border-gray-100 mt-8">
                  <button 
                    onClick={() => handleLike(module.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all active:scale-95 shadow-sm ${module.is_liked ? 'bg-primary-main text-white' : 'bg-white border border-gray-200 text-slate-600'}`}
                  >
                     <ThumbsUp size={18} className={module.is_liked ? 'fill-white' : ''}/> {module.likes_count} Membantu
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-bold text-slate-600 active:scale-95 transition-transform shadow-sm">
                     <Share2 size={18} /> Bagikan
                  </button>
               </div>
             )}

             <div className="pt-6">
                <h3 className="font-bold text-text-primary mb-4 text-lg">Modul Terkait</h3>
                <div className="space-y-4">
                   {modules.filter(m => m.id !== module.id && m.category === module.category).slice(0, 3).map((nextModule) => (
                      <div 
                         key={nextModule.id} 
                         onClick={() => { setActiveModule(nextModule); setPlaying(false); window.scrollTo(0,0); setIsDescExpanded(true); }}
                         className="flex gap-3 active:opacity-50 transition-opacity cursor-pointer"
                      >
                         <div className="w-32 aspect-video bg-gray-100 rounded-lg overflow-hidden relative shrink-0">
                            <img src={nextModule.thumbnail_url} className="w-full h-full object-cover" />
                            <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[8px] px-1 rounded">{nextModule.duration}</span>
                         </div>
                         <div className="flex-1">
                            <h4 className="font-bold text-sm text-text-primary line-clamp-2 leading-snug mb-1">{nextModule.title}</h4>
                            <p className="text-xs text-text-secondary">{nextModule.author_name}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
       </div>
     );
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (viewState === 'WATCH' && activeModule) {
     return <WatchView module={activeModule} />;
  }

  return (
    <div className="min-h-screen bg-white">
       <Header />
       <div className="pb-4 min-h-[60vh]">
          <CategorySlider />
          
          {isLoading && activeCategory !== 'Semua' ? (
             <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-4 border-primary-main border-t-transparent rounded-full animate-spin"></div>
             </div>
          ) : filteredModules.length === 0 ? (
             <EmptyState />
          ) : (
             <div className="px-4 space-y-6 pb-24 mt-4">
               {activeCategory === 'Semua' && searchQuery === '' && displayModules[0] && (
                  <div 
                    onClick={() => { setActiveModule(displayModules[0]); setViewState('WATCH'); }}
                    className="w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer mb-6"
                  >
                    <img src={displayModules[0].thumbnail_url} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-5">
                       <span className="bg-primary-main text-white text-xs font-bold px-2 py-1 rounded w-max mb-2">Trending</span>
                       <h3 className="text-white font-bold text-xl line-clamp-2">{displayModules[0].title}</h3>
                    </div>
                  </div>
               )}

               {displayModules.map((module, idx) => (
                 <div key={module.id}>
                   <div 
                     onClick={() => { setActiveModule(module); setViewState('WATCH'); }}
                     className="flex flex-col gap-3 group active:opacity-90 transition-opacity cursor-pointer"
                   >
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                         <img src={module.thumbnail_url} className="w-full h-full object-cover" />
                         <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
                            {module.duration}
                         </span>
                      </div>
                      <div className="flex gap-3">
                         <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden border border-gray-100">
                            <img src={`https://ui-avatars.com/api/?name=${module.author_name}&background=random`} />
                         </div>
                         <div className="flex-1">
                            <h3 className="font-bold text-text-primary text-sm leading-snug line-clamp-2 mb-1">{module.title}</h3>
                            <p className="text-xs text-text-secondary">{module.author_name} • {module.views_count} views</p>
                         </div>
                      </div>
                   </div>
                 </div>
               ))}

               {hasMore && (
                 <div className="pt-4 pb-8">
                   <Button variant="outline" fullWidth onClick={handleLoadMore} isLoading={isLoading}>
                      Muat Lebih Banyak
                   </Button>
                 </div>
               )}
             </div>
          )}
       </div>
    </div>
  );
};