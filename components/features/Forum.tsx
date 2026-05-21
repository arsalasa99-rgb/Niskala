import React, { useState } from 'react';
import { Button } from '../Button';
import { MessageCircle, ThumbsUp, Plus, User, ShieldCheck, Sparkles, MoreHorizontal, ArrowLeft, Search, Lock, Flag, X, Send, SortAsc } from 'lucide-react';
import { ScrollReveal } from '../Layout';
import { FORUM_DATA } from '../../data/forum';
import { ForumThread, ForumReply, ForumComment } from '../../types';

// Component: Answer Card with Nested Replies
const AnswerCard: React.FC<{ 
   answer: ForumReply; 
   onLike: (id: number) => void;
   onReply: (id: number, text: string) => void; 
}> = ({ answer, onLike, onReply }) => {
   const isAi = answer.author_role === 'Asri.ai';
   const isExpert = answer.author_role === 'Tokoh Adat' || answer.author_role === 'Ahli Hukum' || answer.author_role === 'Admin';
   const [showReplyInput, setShowReplyInput] = useState(false);
   const [replyText, setReplyText] = useState('');

   const handleSubmitReply = () => {
      if(!replyText.trim()) return;
      onReply(answer.id, replyText);
      setReplyText('');
      setShowReplyInput(false);
   };
   
   return (
      <div className={`p-4 rounded-xl border mb-4 ${isAi ? 'bg-gradient-to-br from-white to-primary-main/5 border-primary-main/20' : 'bg-white border-border-soft'}`}>
         <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
               {isAi ? (
                  <div className="w-8 h-8 rounded-full bg-primary-main text-white flex items-center justify-center">
                     <Sparkles size={16} />
                  </div>
               ) : (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isExpert ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                     {isExpert ? <ShieldCheck size={16} /> : <User size={16} />}
                  </div>
               )}
               <div>
                  <div className="flex items-center gap-1">
                     <span className="font-bold text-sm text-text-primary">{answer.author_name}</span>
                     {isExpert && <ShieldCheck size={14} className="text-green-600" />}
                     {isAi && <span className="text-[10px] font-bold bg-primary-main/10 text-primary-main px-1.5 py-0.5 rounded">AI</span>}
                  </div>
                  <p className={`text-xs ${isExpert ? 'text-green-700 font-medium' : 'text-text-secondary'}`}>{answer.author_role} • {answer.created_at}</p>
               </div>
            </div>
            <button className="text-gray-400 hover:text-text-primary tap-active"><MoreHorizontal size={16} /></button>
         </div>
         
         <div className="text-text-primary text-sm leading-relaxed mb-4">
            {answer.content}
         </div>

         <div className="flex items-center gap-4 border-b border-gray-50 pb-3 mb-3">
            <button 
               onClick={() => onLike(answer.id)}
               className={`flex items-center gap-1 text-xs font-medium transition-colors tap-active ${answer.is_liked ? 'text-primary-main' : 'text-text-secondary hover:text-primary-main'}`}
            >
               <ThumbsUp size={14} className={answer.is_liked ? 'fill-primary-main' : ''} /> Bermanfaat ({answer.likes_count})
            </button>
            <button 
               onClick={() => setShowReplyInput(!showReplyInput)}
               className="flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-primary-main tap-active"
            >
               Balas
            </button>
         </div>

         {/* Sub-comments (Replies) */}
         {answer.sub_comments && answer.sub_comments.length > 0 && (
            <div className="space-y-3 pl-4 border-l-2 border-gray-100 mb-3">
               {answer.sub_comments.map(comment => (
                  <div key={comment.id} className="text-xs">
                     <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-text-primary">{comment.author_name}</span>
                        <span className="text-gray-400">• {comment.created_at}</span>
                     </div>
                     <p className="text-text-secondary leading-relaxed">{comment.content}</p>
                  </div>
               ))}
            </div>
         )}

         {/* Reply Input */}
         {showReplyInput && (
            <div className="flex gap-2 items-center animate-fade-in mt-2">
               <input 
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-3 py-2 text-xs focus:border-primary-main outline-none"
                  placeholder="Tulis balasan..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  autoFocus
               />
               <button onClick={handleSubmitReply} className="text-primary-main p-2">
                  <Send size={16} />
               </button>
            </div>
         )}
      </div>
   );
};

// --- FIX: Extract AskForm to separate component to prevent re-render focus loss ---
const AskQuestionModal: React.FC<{ 
   onClose: () => void; 
   onSubmit: (title: string, detail: string, category: string, isAnon: boolean) => void;
   topics: string[];
}> = ({ onClose, onSubmit, topics }) => {
   // Local state for the form inputs
   const [askTitle, setAskTitle] = useState('');
   const [askDetail, setAskDetail] = useState('');
   const [askCategory, setAskCategory] = useState('');
   const [askAnon, setAskAnon] = useState(true);
   const [isSubmitting, setIsSubmitting] = useState(false);

   const handleSubmit = () => {
      if (!askTitle || !askCategory) return;
      setIsSubmitting(true);
      // Simulate network request
      setTimeout(() => {
         onSubmit(askTitle, askDetail, askCategory, askAnon);
         setIsSubmitting(false);
      }, 1000);
   };

   return (
      <div className="fixed inset-0 z-50 flex items-end justify-center animate-fade-in">
         <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
         <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 relative animate-slide-up shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-xl text-text-primary">Ajukan Pertanyaan</h3>
               <button onClick={onClose} className="tap-active"><X className="text-text-secondary" /></button>
            </div>
            
            <div className="space-y-4 mb-6">
               <div>
                  <label className="block text-sm font-bold text-text-secondary mb-2">Topik</label>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                     {topics.slice(1).map(t => (
                        <button 
                           key={t}
                           onClick={() => setAskCategory(t)}
                           className={`px-3 py-1.5 rounded-full border text-sm transition-all tap-active ${askCategory === t ? 'bg-primary-main text-white border-primary-main' : 'bg-white border-border-soft text-text-secondary'}`}
                        >
                           {t}
                        </button>
                     ))}
                  </div>
               </div>

               <div>
                  <label className="block text-sm font-bold text-text-secondary mb-2">Pertanyaan</label>
                  <input 
                     className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-border-soft focus:ring-2 focus:ring-primary-main/50 outline-none font-bold text-text-primary"
                     placeholder="Apa yang ingin Anda tanyakan?"
                     value={askTitle}
                     onChange={(e) => setAskTitle(e.target.value)}
                     autoFocus
                  />
               </div>

               <div>
                  <label className="block text-sm font-bold text-text-secondary mb-2">Detail (Opsional)</label>
                  <textarea 
                     className="w-full h-24 px-4 py-3 rounded-xl bg-gray-50 border border-border-soft focus:ring-2 focus:ring-primary-main/50 outline-none text-sm resize-none"
                     placeholder="Berikan konteks..."
                     value={askDetail}
                     onChange={(e) => setAskDetail(e.target.value)}
                  />
               </div>

               <div className="bg-cream-top p-4 rounded-xl flex items-center justify-between border border-primary-main/10">
                  <div className="flex items-center gap-2">
                     <Lock size={16} className="text-primary-main" />
                     <span className="text-sm font-medium text-text-primary">Tanyakan sebagai Anonim</span>
                  </div>
                  <div 
                      onClick={() => setAskAnon(!askAnon)}
                      className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer tap-active ${askAnon ? 'bg-primary-main' : 'bg-gray-300'}`}
                   >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${askAnon ? 'left-5' : 'left-1'}`} />
                   </div>
               </div>
            </div>

            <Button 
               fullWidth 
               onClick={handleSubmit}
               isLoading={isSubmitting}
               disabled={!askTitle || !askCategory}
            >
               Kirim Pertanyaan
            </Button>
         </div>
      </div>
   );
};

export const ForumScreen: React.FC = () => {
  const [viewState, setViewState] = useState<'FEED' | 'DETAIL' | 'ASK'>('FEED');
  const [activePost, setActivePost] = useState<ForumThread | null>(null);
  
  // Isolated Local Data State
  const [posts, setPosts] = useState<ForumThread[]>(FORUM_DATA);

  // Filters
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'TERBARU' | 'POPULER'>('POPULER');

  // Comment Input (Main Reply to Thread)
  const [replyText, setReplyText] = useState('');

  // -- LOGIC --

  const handlePostLike = (id: number) => {
    setPosts(prev => prev.map(p => {
       if (p.id === id) {
          return { ...p, likes_count: p.is_liked ? p.likes_count - 1 : p.likes_count + 1, is_liked: !p.is_liked };
       }
       return p;
    }));
    if (activePost && activePost.id === id) {
       setActivePost(prev => prev ? ({ ...prev, likes_count: prev.is_liked ? prev.likes_count - 1 : prev.likes_count + 1, is_liked: !prev.is_liked }) : null);
    }
  };

  const handleAnswerLike = (postId: number, answerId: number) => {
    setPosts(prev => prev.map(p => {
       if (p.id === postId) {
          const newAnswers = p.replies.map(a => 
             a.id === answerId ? { ...a, likes_count: a.is_liked ? a.likes_count - 1 : a.likes_count + 1, is_liked: !a.is_liked } : a
          );
          return { ...p, replies: newAnswers };
       }
       return p;
    }));
    if (activePost && activePost.id === postId) {
       setActivePost(prev => {
          if(!prev) return null;
          return { ...prev, replies: prev.replies.map(a => a.id === answerId ? { ...a, likes_count: a.is_liked ? a.likes_count - 1 : a.likes_count + 1, is_liked: !a.is_liked } : a) };
       });
    }
  };

  const handleAddReply = () => {
     if (!replyText.trim() || !activePost) return;
     const newAnswer: ForumReply = {
        id: Date.now(),
        author_name: "Saya",
        author_role: "User",
        content: replyText,
        likes_count: 0,
        created_at: "Baru saja",
        is_liked: false,
        sub_comments: []
     };
     
     const updatedPost = { ...activePost, replies: [...activePost.replies, newAnswer], replies_count: activePost.replies_count + 1 };
     setActivePost(updatedPost);
     setPosts(prev => prev.map(p => p.id === activePost.id ? updatedPost : p));
     setReplyText('');
  };

  const handleAddSubReply = (postId: number, answerId: number, text: string) => {
     const newComment: ForumComment = {
        id: Date.now(),
        author_name: "Saya",
        content: text,
        created_at: "Baru saja"
     };

     setPosts(prev => prev.map(p => {
        if(p.id === postId) {
           const newAnswers = p.replies.map(a => 
              a.id === answerId ? { ...a, sub_comments: [...(a.sub_comments || []), newComment] } : a
           );
           return { ...p, replies: newAnswers };
        }
        return p;
     }));

     if(activePost && activePost.id === postId) {
        setActivePost(prev => {
           if(!prev) return null;
           const newAnswers = prev.replies.map(a => 
              a.id === answerId ? { ...a, sub_comments: [...(a.sub_comments || []), newComment] } : a
           );
           return { ...prev, replies: newAnswers };
        });
     }
  };

  // --- NEW: Handle Create Thread ---
  const handleCreateThread = (title: string, detail: string, category: string, isAnon: boolean) => {
      const newThread: ForumThread = {
         id: Date.now(),
         title: title,
         body_text: detail,
         topic: category as any,
         author_alias: isAnon ? "Hamba Allah" : "Saya",
         is_anonymous: isAnon,
         likes_count: 0,
         is_liked: false,
         replies_count: 0,
         created_at: "Baru saja",
         replies: [],
         thread_type: 'DISKUSI',
         moderation_status: 'APPROVED'
      };

      // Add to beginning of list
      setPosts(prev => [newThread, ...prev]);
      
      // Reset view
      setViewState('FEED');
      setActiveFilter('Semua'); // Switch to 'Semua' so user sees their post
      setSortBy('TERBARU'); // Switch sort to see new post
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const topics = ['Semua', 'Adat', 'Hukum', 'Agama', 'Kesetaraan', 'Pernikahan Anak', 'Kekerasan', 'Kesehatan'];
  
  const filteredPosts = posts.filter(post => {
     const matchesFilter = activeFilter === 'Semua' || post.topic === activeFilter;
     const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
     return matchesFilter && matchesSearch;
  }).sort((a, b) => {
     if (sortBy === 'POPULER') return b.likes_count - a.likes_count;
     return b.id - a.id; 
  });

  const handleCategoryChange = (topic: string) => {
     setActiveFilter(topic);
     window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReport = () => {
     if(confirm("Laporkan diskusi ini karena melanggar pedoman komunitas?")) {
        alert("Laporan diterima. Terima kasih telah menjaga komunitas Pade.id.");
     }
  };

  const Header = () => {
     return (
        <div className="sticky top-0 z-30 bg-cream-mid pt-2 pb-2 shadow-sm border-b border-border-soft relative">
           <div className="absolute inset-0 pattern-sasak opacity-50 pointer-events-none" />
           <div className="relative z-10">
               <div className="px-4 mb-4 pt-4">
                  <h2 className="text-2xl font-bold text-text-primary mb-1">Forum Dialog</h2>
                  <p className="text-text-secondary text-sm mb-4">Diskusi Adat, Hukum, dan Agama yang aman.</p>
                  
                  <div className="flex items-center gap-2">
                     <div className="bg-white rounded-xl border border-border-soft flex items-center px-4 py-2 shadow-sm flex-1">
                        <Search className="w-5 h-5 text-gray-400 mr-3" />
                        <input 
                           className="bg-transparent outline-none w-full text-sm text-text-primary placeholder:text-gray-400"
                           placeholder="Cari pertanyaan..."
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                        />
                     </div>
                     <button 
                        onClick={() => setSortBy(prev => prev === 'POPULER' ? 'TERBARU' : 'POPULER')}
                        className={`p-2.5 rounded-xl border border-border-soft flex items-center justify-center transition-colors tap-active ${sortBy === 'POPULER' ? 'bg-primary-main text-white border-primary-main' : 'bg-white text-text-secondary'}`}
                     >
                        <SortAsc size={20} />
                     </button>
                  </div>
               </div>

               <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-2">
                  {topics.map(topic => (
                     <button 
                        key={topic}
                        onClick={() => handleCategoryChange(topic)}
                        className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all tap-active ${
                           activeFilter === topic 
                           ? 'bg-text-primary text-white shadow-md' 
                           : 'bg-white border border-border-soft text-text-primary'
                        }`}
                     >
                        {topic}
                     </button>
                  ))}
               </div>
           </div>
        </div>
     );
  };

  const DetailView = () => {
     if (!activePost) return null;
     
     return (
        <div className="min-h-screen bg-cream-mid pb-24 animate-slide-up relative">
           <div className="absolute inset-0 pattern-sasak opacity-50 pointer-events-none fixed" />
           {/* Sticky Header */}
           <div className="sticky top-0 bg-white/95 backdrop-blur-md z-20 border-b border-border-soft px-4 py-3 flex items-center gap-3">
              <button onClick={() => setViewState('FEED')} className="p-2 -ml-2 rounded-full hover:bg-gray-100 tap-active">
                 <ArrowLeft className="text-text-primary" />
              </button>
              <span className="font-bold text-text-primary truncate flex-1">Detail Diskusi</span>
              <button onClick={handleReport} className="text-text-secondary hover:text-red-500 tap-active"><Flag size={20} /></button>
           </div>

           <div className="p-4 relative z-10">
              {/* Question */}
              <div className="mb-6 bg-white p-6 rounded-2xl shadow-sm border border-border-soft">
                 <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-gray-50 border border-border-soft rounded-md text-xs font-bold text-text-secondary uppercase">{activePost.topic}</span>
                    <span className="text-xs text-text-secondary">• {activePost.created_at}</span>
                 </div>
                 <h1 className="text-xl font-bold text-text-primary mb-3 font-serif leading-tight">{activePost.title}</h1>
                 {activePost.body_text && <p className="text-text-secondary text-sm leading-relaxed mb-4">{activePost.body_text}</p>}
                 
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">
                          {activePost.is_anonymous ? <Lock size={12}/> : activePost.author_alias.charAt(0)}
                       </div>
                       <span className="text-xs font-medium text-text-secondary">{activePost.author_alias}</span>
                    </div>
                    <div className="flex gap-4 text-xs font-bold text-text-secondary">
                       <button onClick={() => handlePostLike(activePost.id)} className={`flex items-center gap-1 transition-colors tap-active ${activePost.is_liked ? 'text-primary-main' : ''}`}>
                          <ThumbsUp size={14} className={activePost.is_liked ? 'fill-primary-main' : ''} /> {activePost.likes_count}
                       </button>
                       <span className="flex items-center gap-1"><MessageCircle size={14}/> {activePost.replies_count}</span>
                    </div>
                 </div>
              </div>

              {/* Answers */}
              <div className="space-y-4">
                 <h3 className="font-bold text-text-primary border-b border-border-soft pb-2 mb-4 bg-white/50 backdrop-blur-sm inline-block px-2 rounded-lg">Jawaban ({activePost.replies.length})</h3>
                 
                 {activePost.replies.map(answer => (
                    <AnswerCard 
                       key={answer.id} 
                       answer={answer} 
                       onLike={(aid) => handleAnswerLike(activePost.id, aid)} 
                       onReply={(aid, text) => handleAddSubReply(activePost.id, aid, text)}
                    />
                 ))}

                 {activePost.replies.length === 0 && (
                    <div className="text-center py-8 text-text-secondary bg-white/60 backdrop-blur-sm rounded-xl">
                       <p className="mb-4">Belum ada jawaban. Jadilah yang pertama!</p>
                    </div>
                 )}
              </div>

              {/* Discussion / Comments Input */}
              <div className="mt-8 pt-8 border-t border-border-soft bg-white/80 backdrop-blur-sm p-4 rounded-xl sticky bottom-4 shadow-lg">
                 <div className="bg-white p-3 rounded-xl border border-border-soft flex gap-2 items-center">
                    <input 
                       className="flex-1 bg-transparent text-sm outline-none"
                       placeholder="Tambahkan jawaban..."
                       value={replyText}
                       onChange={(e) => setReplyText(e.target.value)}
                    />
                    <button 
                        onClick={handleAddReply}
                        disabled={!replyText.trim()}
                        className="p-2 text-primary-main hover:bg-primary-main/10 rounded-full disabled:opacity-50 tap-active"
                     >
                        <Send size={18}/>
                     </button>
                 </div>
              </div>
           </div>
        </div>
     );
  };

  if (viewState === 'DETAIL') return <DetailView />;

  return (
    <div className="min-h-screen bg-cream-mid pb-20 relative">
      <div className="absolute inset-0 pattern-sasak opacity-50 pointer-events-none fixed z-0" />
      
      <Header />

      <div className="px-4 py-2 space-y-4 relative z-10">
         {filteredPosts.length === 0 ? (
             <div className="text-center py-20 animate-fade-in bg-white/60 backdrop-blur-sm rounded-2xl p-6">
               <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <Search size={24} />
               </div>
               <h3 className="font-bold text-text-primary">Belum ada diskusi</h3>
               <p className="text-text-secondary text-sm mb-4">
                  Jadilah yang pertama bertanya di topik "{activeFilter}".
               </p>
               <Button onClick={() => setViewState('ASK')}>Ajukan Pertanyaan</Button>
            </div>
         ) : (
            filteredPosts.map((post, idx) => (
               <ScrollReveal key={post.id} delay={idx * 50}>
                 <div 
                    onClick={() => { setActivePost(post); setViewState('DETAIL'); window.scrollTo(0,0); }}
                    className="bg-white p-5 rounded-2xl border border-border-soft shadow-sm hover-lift tap-active cursor-pointer group"
                 >
                    <div className="flex items-center gap-2 mb-2">
                       <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                          {post.is_anonymous ? <Lock size={12}/> : <User size={12} />}
                       </div>
                       <p className="text-xs font-bold text-text-secondary">
                          {post.author_alias} • <span className="font-normal">{post.created_at}</span>
                       </p>
                       {post.thread_type === 'PANDUAN' && <span className="ml-auto text-[10px] font-bold bg-primary-main/10 text-primary-main px-2 py-0.5 rounded-full">Panduan</span>}
                    </div>
                    
                    <h3 className="font-bold text-text-primary text-lg mb-2 font-serif leading-tight">
                       {post.title}
                    </h3>
                    
                    {post.body_text && (
                       <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                          {post.body_text}
                       </p>
                    )}
   
                    <div className="flex items-center justify-between mt-4">
                       <span className="text-xs px-2 py-1 bg-gray-100 rounded-md text-text-secondary font-medium">{post.topic}</span>
                       <div className="flex items-center gap-4 text-text-secondary text-xs font-medium">
                          <span className={`flex items-center gap-1 ${post.is_liked ? 'text-primary-main' : ''}`}><ThumbsUp size={14} className={post.is_liked ? 'fill-primary-main' : ''}/> {post.likes_count}</span>
                          <span className="flex items-center gap-1"><MessageCircle size={14} /> {post.replies_count}</span>
                       </div>
                    </div>
                 </div>
               </ScrollReveal>
            ))
         )}
      </div>

      <button 
         onClick={() => setViewState('ASK')}
         className="fixed bottom-6 right-6 bg-primary-main text-white p-4 rounded-full shadow-lg shadow-primary-main/30 tap-active transition-transform flex items-center gap-2 z-40 hover:shadow-xl hover:bg-primary-dark"
      >
         <Plus size={24} />
         <span className="font-bold pr-1">Tanya</span>
      </button>

      {viewState === 'ASK' && (
         <AskQuestionModal 
            onClose={() => setViewState('FEED')}
            onSubmit={handleCreateThread}
            topics={topics}
         />
      )}
    </div>
  );
};