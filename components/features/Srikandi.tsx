
import React, { useState, useEffect, useMemo } from 'react';
import { STORY_DATA } from '../../data/stories';
import { StoryItem, StoryComment } from '../../types';
import { Button } from '../Button';
import { ScrollReveal } from '../Layout';
import { ArrowLeft, Share2, Bookmark, Heart, PenTool, CheckCircle, ChevronRight, User, Search, Send, BookOpen, ChevronLeft, Quote, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface SrikandiProps {
  onBack: () => void;
  isSafeMode: boolean;
}

export const SrikandiScreen: React.FC<SrikandiProps> = ({ onBack, isSafeMode }) => {
  const [viewState, setViewState] = useState<'LIST' | 'READ' | 'WRITE'>('LIST');
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  
  // Isolated Local Data State
  const [stories, setStories] = useState<StoryItem[]>(STORY_DATA);

  // --- ACTIONS ---

  const handleLike = (id: number) => {
    setStories(prev => prev.map(s => s.id === id ? { ...s, likes_count: s.is_liked ? s.likes_count - 1 : s.likes_count + 1, is_liked: !s.is_liked } : s));
    if(activeStory && activeStory.id === id) {
       setActiveStory(prev => prev ? ({ ...prev, likes_count: prev.is_liked ? prev.likes_count - 1 : prev.likes_count + 1, is_liked: !prev.is_liked }) : null);
    }
  };

  const handleSave = (id: number) => {
     setStories(prev => prev.map(s => s.id === id ? { ...s, is_saved: !s.is_saved } : s));
     if(activeStory && activeStory.id === id) {
        setActiveStory(prev => prev ? ({ ...prev, is_saved: !prev.is_saved }) : null);
     }
  };

  const handleComment = (text: string) => {
     if(!activeStory || !text.trim()) return;
     const newComment: StoryComment = {
        id: Date.now(),
        author: "Saya",
        text: text,
        date: "Baru saja"
     };
     const updatedStory = { ...activeStory, comments: [newComment, ...activeStory.comments] };
     setActiveStory(updatedStory);
     setStories(prev => prev.map(s => s.id === activeStory.id ? updatedStory : s));
  };

  // --- COMPONENT: WRITE VIEW ---
  const WriteView = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(true);
    const [status, setStatus] = useState<'IDLE' | 'SAVING' | 'SENT'>('IDLE');
    const [isRefining, setIsRefining] = useState(false);

    const handleSend = () => {
       if (!title || !content) return;
       setStatus('SAVING');
       setTimeout(() => setStatus('SENT'), 1500);
    };

    const handleRefine = async () => {
      if (!content || content.length < 20) return;
      setIsRefining(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-lite-latest',
          contents: `Kamu adalah editor cerita yang peka. Perbaiki ejaan, tanda baca, dan alur kalimat dari teks berikut agar lebih mengalir, enak dibaca, dan menyentuh hati. 
          PENTING:
          1. Jangan ubah makna cerita.
          2. Pertahankan gaya bahasa personal penulisnya (jangan jadi kaku).
          3. Rapikan paragrafnya.
          
          Teks: "${content}"`,
        });
        if (response.text) {
          setContent(response.text.trim());
        }
      } catch (error) {
        console.error("AI Refine Error", error);
      } finally {
        setIsRefining(false);
      }
    };

    if (status === 'SENT') {
       return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-fade-in relative">
             <div className="relative z-10">
               <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600 animate-scale-in mx-auto">
                  <CheckCircle size={40} />
               </div>
               <h2 className="text-2xl font-bold text-text-primary mb-2">Cerita Terkirim</h2>
               <p className="text-text-secondary mb-8 max-w-xs mx-auto">
                  Terima kasih telah berbagi. Ceritamu sedang dikurasi oleh tim kami.
               </p>
               <Button onClick={() => setViewState('LIST')}>Kembali Membaca</Button>
             </div>
          </div>
       );
    }

    return (
       <div className="min-h-screen bg-cream-mid animate-slide-up relative">
          <div className="sticky top-0 bg-white/95 backdrop-blur-md z-20 border-b border-border-soft px-4 py-3 flex items-center justify-between">
             <button onClick={() => setViewState('LIST')} className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:scale-[0.99]">
                <ArrowLeft className="text-text-primary" />
             </button>
             <span className="font-bold text-text-primary">Tulis Cerita</span>
             <div className="w-10" />
          </div>

          <div className="p-6 max-w-lg mx-auto relative z-10">
             <ScrollReveal>
                <div className="mb-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-primary-main/10 flex gap-3 shadow-sm">
                   <Heart className="w-6 h-6 text-primary-main shrink-0 mt-1" />
                   <div>
                      <h4 className="font-bold text-primary-dark text-sm mb-1">Ruang Aman Bercerita</h4>
                      <p className="text-xs text-text-secondary leading-relaxed">
                         Ceritamu bisa menjadi kekuatan bagi perempuan lain. Identitasmu aman.
                      </p>
                   </div>
                </div>
             </ScrollReveal>

             <div className="space-y-6 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-border-soft relative">
                <input 
                   className="w-full text-xl font-bold border-b border-border-soft py-2 outline-none focus:border-primary-main bg-transparent placeholder:text-gray-300"
                   placeholder="Judul Cerita..."
                   value={title}
                   onChange={(e) => setTitle(e.target.value)}
                />
                
                <div className="relative">
                   <textarea 
                      className="w-full min-h-[300px] text-lg leading-relaxed text-text-primary outline-none resize-none bg-transparent placeholder:text-gray-300 pb-10"
                      placeholder="Mulai menulis ceritamu di sini..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                   />
                   
                   {/* AI Refine Button */}
                   {content.length > 20 && (
                      <button 
                        onClick={handleRefine}
                        disabled={isRefining}
                        className="absolute bottom-0 right-0 mb-2 flex items-center gap-1.5 px-3 py-1.5 bg-white border border-primary-main/30 rounded-full text-xs font-bold text-primary-main shadow-sm hover:bg-primary-main/5 active:scale-95 transition-all"
                      >
                         <Sparkles size={14} className={isRefining ? 'animate-spin' : ''} />
                         {isRefining ? 'Merapikan...' : 'Rapikan Tulisan'}
                      </button>
                   )}
                </div>
             </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border-soft p-4 flex items-center justify-between shadow-lg z-30">
             <div className="flex items-center gap-2 cursor-pointer tap-active" onClick={() => setIsAnonymous(!isAnonymous)}>
                <div className={`w-10 h-6 rounded-full relative transition-colors ${isAnonymous ? 'bg-primary-main' : 'bg-gray-300'}`}>
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isAnonymous ? 'left-5' : 'left-1'}`} />
                </div>
                <span className="text-sm text-text-secondary font-medium">{isAnonymous ? 'Anonim' : 'Nama Terbuka'}</span>
             </div>
             <Button onClick={handleSend} disabled={!title || !content} isLoading={status === 'SAVING'}>
                Kirim Cerita
             </Button>
          </div>
       </div>
    );
  };

  // --- COMPONENT: READ VIEW (WITH PAGINATION) ---
  const ReadView = ({ story }: { story: StoryItem }) => {
     const [mode, setMode] = useState<'SYNOPSIS' | 'BOOK'>('SYNOPSIS');
     const [currentPage, setCurrentPage] = useState(0);

     // Simulate Pages: Split HTML by paragraph tags for "Book Mode"
     // Groups 1 paragraph per page to increase page count (3-10 pages)
     const pages = useMemo(() => {
        const paragraphs = story.full_content.match(/<p>.*?<\/p>/g) || [];
        const itemsPerPage = 1; // CHANGE: 1 Paragraph per page for better "Book Feel"
        const chunks = [];
        for (let i = 0; i < paragraphs.length; i += itemsPerPage) {
           chunks.push(paragraphs.slice(i, i + itemsPerPage).join(''));
        }
        // If content is too short, fallback to single page, but usually stories have >3 paragraphs now
        return chunks.length > 0 ? chunks : [story.full_content];
     }, [story.full_content]);

     // --- MODE 1: SYNOPSIS (PREVIEW) ---
     if (mode === 'SYNOPSIS') {
        return (
           <div className="min-h-screen bg-white animate-fade-in relative flex flex-col">
              {/* Hero Image */}
              <div className="relative h-[45vh] w-full overflow-hidden shrink-0">
                 <img 
                    src={story.image_url} 
                    className={`w-full h-full object-cover transition-all duration-700 ${isSafeMode ? 'blur-xl' : ''}`}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                 
                 {/* Top Nav */}
                 <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
                    <button onClick={() => setViewState('LIST')} className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors shadow-sm border border-white/20">
                       <ArrowLeft size={20} />
                    </button>
                    <div className="flex gap-2">
                       <button onClick={() => handleSave(story.id)} className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors shadow-sm border border-white/20">
                          <Bookmark size={20} className={story.is_saved ? 'fill-white' : ''}/>
                       </button>
                       <button className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors shadow-sm border border-white/20">
                          <Share2 size={20} />
                       </button>
                    </div>
                 </div>
              </div>

              {/* Card Content */}
              <div className="flex-1 px-6 -mt-12 relative z-10 pb-24">
                 <ScrollReveal>
                    <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-lg shadow-gray-200/50">
                        <span className="px-3 py-1 bg-primary-main/10 text-primary-main text-xs font-bold rounded-full uppercase tracking-wider mb-4 inline-block border border-primary-main/20">
                           {story.category}
                        </span>
                        <h1 className="text-3xl font-serif font-bold text-text-primary leading-tight mb-4">
                           {story.title}
                        </h1>
                        <div className="flex items-center gap-3 text-text-secondary text-sm border-b border-gray-100 pb-4 mb-4">
                           <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                              {story.is_anonymous ? <User size={14}/> : <img src={`https://ui-avatars.com/api/?name=${story.author}&background=random`} className="w-full h-full rounded-full"/>}
                           </div>
                           <span className="font-bold">{story.author}</span>
                           <span className="w-1 h-1 bg-gray-300 rounded-full"/>
                           <span>{story.read_time} baca</span>
                        </div>

                        {/* Synopsis / Excerpt */}
                        <div className="relative pl-6 mb-6">
                           <Quote className="absolute left-0 top-0 text-primary-main/20 w-8 h-8 -scale-x-100" />
                           <p className="text-text-secondary italic leading-relaxed font-medium">
                              "{story.excerpt}"
                           </p>
                        </div>

                        <div className="flex gap-4 text-sm font-bold text-text-secondary">
                           <span className="flex items-center gap-1"><Heart size={16} className="text-primary-main"/> {story.likes_count}</span>
                           <span className="flex items-center gap-1"><BookOpen size={16} className="text-blue-500"/> {pages.length} Halaman</span>
                        </div>
                    </div>
                 </ScrollReveal>
              </div>

              {/* Floating Action Buttons (UPDATED WITH BACK BUTTON) */}
              <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent z-20 flex gap-3 items-center">
                 <button 
                    onClick={() => setViewState('LIST')}
                    className="h-14 w-14 rounded-2xl bg-white border border-gray-200 text-text-secondary flex items-center justify-center shadow-lg active:scale-95 transition-all hover:bg-gray-50 shrink-0"
                 >
                    <ArrowLeft size={24} />
                 </button>
                 <Button 
                    onClick={() => setMode('BOOK')} 
                    size="lg" 
                    fullWidth 
                    className="shadow-xl shadow-primary-main/30 h-14 text-lg rounded-2xl flex-1"
                 >
                    Baca Cerita Lengkap
                 </Button>
              </div>
           </div>
        );
     }

     // --- MODE 2: BOOK MODE (PAGINATION) ---
     return (
        <div className="min-h-screen bg-[#FAF9F6] flex flex-col animate-fade-in relative">
           {/* Minimal Header */}
           <div className="px-4 py-4 flex items-center justify-between border-b border-gray-100 bg-[#FAF9F6] sticky top-0 z-10">
              <button onClick={() => setMode('SYNOPSIS')} className="text-text-secondary hover:text-primary-main flex items-center gap-1 font-medium text-sm tap-active px-2 py-1 rounded-md">
                 <ChevronLeft size={20} /> Kembali
              </button>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                 Halaman {currentPage + 1} dari {pages.length}
              </div>
              <button onClick={() => handleSave(story.id)} className="text-text-secondary">
                 <Bookmark size={20} className={story.is_saved ? 'fill-primary-main text-primary-main' : ''} />
              </button>
           </div>

           {/* Book Content - Centered for better reading experience with single paragraph */}
           <div className="flex-1 px-6 py-8 overflow-y-auto flex flex-col justify-center max-w-2xl mx-auto w-full min-h-[60vh]">
              <div className="animate-fade-in key-{currentPage}">
                 {currentPage === 0 && (
                    <h2 className="text-2xl font-serif font-bold text-gray-800 mb-8 leading-tight border-b-2 border-primary-main/20 pb-4 inline-block">
                       {story.title}
                    </h2>
                 )}
                 <div 
                    className="prose prose-xl text-gray-800 leading-[2.4] font-serif"
                    dangerouslySetInnerHTML={{ __html: pages[currentPage] }}
                 />
              </div>
           </div>

           {/* Bottom Navigation */}
           <div className="sticky bottom-0 bg-[#FAF9F6]/95 backdrop-blur border-t border-gray-100 p-4 pb-6">
              <div className="flex items-center justify-between max-w-2xl mx-auto gap-4">
                 <button 
                    onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                    disabled={currentPage === 0}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold disabled:opacity-30 disabled:border-transparent flex items-center justify-center gap-2 hover:bg-white transition-colors active:scale-95"
                 >
                    <ChevronLeft size={18} /> Sebelumnya
                 </button>
                 
                 {currentPage < pages.length - 1 ? (
                    <button 
                       onClick={() => {
                          setCurrentPage(p => Math.min(pages.length - 1, p + 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                       }}
                       className="flex-[2] py-3 rounded-xl bg-primary-main text-white font-bold shadow-lg shadow-primary-main/20 flex items-center justify-center gap-2 active:scale-95 transition-transform"
                    >
                       Selanjutnya <ChevronRight size={18} />
                    </button>
                 ) : (
                    <button 
                       onClick={() => setMode('SYNOPSIS')} 
                       className="flex-[2] py-3 rounded-xl bg-green-600 text-white font-bold shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 active:scale-95 transition-transform"
                    >
                       Selesai Membaca <CheckCircle size={18} />
                    </button>
                 )}
              </div>
           </div>
        </div>
     );
  };

  // --- LIST VIEW (Main Feed) ---
  const ListView = () => {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [displayLimit, setDisplayLimit] = useState(5);
    const [isLoading, setIsLoading] = useState(false);

    const categories = ['Semua', 'Perjuangan', 'Keluarga', 'Ekonomi', 'Pendidikan', 'Inspirasi'];

    const filteredStories = stories.filter(story => {
       const matchesCategory = activeCategory === 'Semua' || story.category === activeCategory;
       const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             story.full_content.toLowerCase().includes(searchQuery.toLowerCase());
       return matchesCategory && matchesSearch;
    });

    const displayStories = filteredStories.slice(0, displayLimit);
    const hasMore = displayLimit < filteredStories.length;

    const handleLoadMore = () => {
       setIsLoading(true);
       setTimeout(() => {
          setDisplayLimit(prev => prev + 5);
          setIsLoading(false);
       }, 800);
    };

    const handleCategoryChange = (cat: string) => {
       setActiveCategory(cat);
       setDisplayLimit(5);
       window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
      <div className="min-h-screen bg-cream-mid pb-24 relative">
         <div className="bg-cream-mid pt-6 pb-2 px-6 sticky top-0 z-20 backdrop-blur-md bg-opacity-95 shadow-sm border-b border-border-soft">
             <div className="flex justify-between items-center mb-4">
               <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 tap-active">
                  <ArrowLeft className="text-text-primary" />
               </button>
               <button onClick={() => setViewState('WRITE')} className="flex items-center gap-2 text-primary-main font-bold text-sm bg-primary-main/10 px-3 py-1.5 rounded-full tap-active">
                  <PenTool size={16} />
                  Tulis Cerita
               </button>
             </div>
             
             <div className="mb-4">
               <h1 className="text-3xl font-extrabold text-text-primary mb-1">Srikandi Bercerita</h1>
               <p className="text-text-secondary text-sm">Suara hati perempuan Sasak.</p>
             </div>

             <div className="relative mb-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                   placeholder="Cari judul atau topik..." 
                   className="w-full pl-9 pr-4 py-2 rounded-lg bg-white border border-border-soft text-sm outline-none focus:border-primary-main shadow-sm"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>
         </div>

         <div className="sticky top-[160px] z-10 bg-cream-mid/95 backdrop-blur-sm py-3 mb-2 relative">
            <div className="flex overflow-x-auto gap-2 px-6 no-scrollbar">
               {categories.map((cat, i) => (
                  <button 
                     key={cat} 
                     onClick={() => handleCategoryChange(cat)}
                     className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all tap-active border ${
                        activeCategory === cat 
                        ? 'bg-text-primary text-white border-text-primary shadow-md' 
                        : 'bg-white border-border-soft text-text-secondary hover:bg-gray-50'
                     }`}
                  >
                     {cat}
                  </button>
               ))}
            </div>
         </div>

         <div className="px-6 space-y-6 relative z-0">
            {displayStories.map((story, idx) => (
               <ScrollReveal key={`feed-${story.id}`} delay={idx * 50}>
                  <div 
                     onClick={() => { setActiveStory(story); setViewState('READ'); window.scrollTo(0,0); }}
                     className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border-soft tap-active cursor-pointer group hover:shadow-md transition-all duration-300"
                  >
                     <div className="h-48 overflow-hidden relative">
                        <img 
                           src={story.image_url} 
                           className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isSafeMode ? 'blur-md' : ''}`} 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-text-primary text-xs font-bold px-2 py-1 rounded-lg border border-white/50">
                           {story.category}
                        </span>
                        <div className="absolute bottom-3 left-4 text-white text-xs font-medium flex items-center gap-2">
                           <User size={12} /> {story.author}
                        </div>
                     </div>
                     <div className="p-5">
                        <h3 className="text-lg font-bold text-text-primary mb-2 leading-tight font-serif line-clamp-2">
                           {story.title}
                        </h3>
                        <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 mb-4">
                           {story.excerpt}
                        </p>
                        <div className="flex justify-between items-center text-xs text-text-secondary border-t border-gray-100 pt-3">
                           <span>{story.read_time} baca</span>
                           <span className="flex items-center gap-1 text-primary-main font-bold">
                              Baca Kisah <ChevronRight size={14}/>
                           </span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>
            ))}

            {hasMore && (
               <div className="pt-4 pb-8">
                  <Button 
                     variant="ghost" 
                     fullWidth 
                     isLoading={isLoading} 
                     onClick={handleLoadMore}
                  >
                     Muat Cerita Lainnya
                  </Button>
               </div>
            )}
         </div>
      </div>
    );
  };

  if (viewState === 'WRITE') return <WriteView />;
  if (viewState === 'READ' && activeStory) return <ReadView story={activeStory} />;
  return <ListView />;
};
