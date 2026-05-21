import React, { useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import { EDU_DATA } from '../../data/education';
import { STORY_DATA } from '../../data/stories';

interface SearchProps {
  onBack: () => void;
}

export const SearchScreen: React.FC<SearchProps> = ({ onBack }) => {
  const [query, setQuery] = useState('');

  // Search logic aggregates data from isolated sources locally only for display
  const filteredModules = EDU_DATA.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
  const filteredStories = STORY_DATA.filter(s => s.title.toLowerCase().includes(query.toLowerCase()));

  const hasResults = query.length > 0 && (filteredModules.length > 0 || filteredStories.length > 0);

  return (
    <div className="min-h-screen bg-white animate-fade-in">
      <div className="sticky top-0 bg-white z-10 p-4 border-b border-border-soft flex items-center gap-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
           <ArrowLeft size={24} className="text-text-secondary" />
        </button>
        <div className="flex-1 relative">
           <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
           <input 
             autoFocus
             value={query}
             onChange={(e) => setQuery(e.target.value)}
             placeholder="Cari modul, cerita, atau topik..." 
             className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-primary-main/30"
           />
        </div>
      </div>

      <div className="p-4">
         {!query && (
           <div className="text-center text-text-secondary mt-10">
              <Search size={48} className="mx-auto mb-4 opacity-20" />
              <p>Ketik sesuatu untuk mulai mencari</p>
           </div>
         )}

         {query && !hasResults && (
           <div className="text-center text-text-secondary mt-10">
              <p>Tidak ditemukan hasil untuk "{query}"</p>
           </div>
         )}

         {hasResults && (
           <div className="space-y-6">
             {filteredModules.length > 0 && (
               <div>
                  <h3 className="font-bold text-sm text-text-secondary uppercase mb-3">Modul Edukasi</h3>
                  <div className="space-y-3">
                    {filteredModules.map(m => (
                      <div key={m.id} className="flex gap-4 p-3 rounded-xl border border-border-soft hover:bg-cream-mid transition-colors cursor-pointer">
                         <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={m.thumbnail_url} className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <h4 className="font-bold text-text-primary line-clamp-1">{m.title}</h4>
                            <span className="text-xs px-2 py-0.5 rounded bg-primary-main/10 text-primary-main mt-1 inline-block">{m.category}</span>
                         </div>
                      </div>
                    ))}
                  </div>
               </div>
             )}

             {filteredStories.length > 0 && (
               <div>
                  <h3 className="font-bold text-sm text-text-secondary uppercase mb-3">Cerita Srikandi</h3>
                  <div className="space-y-3">
                    {filteredStories.map(s => (
                      <div key={s.id} className="p-4 rounded-xl border border-border-soft hover:bg-cream-mid transition-colors cursor-pointer">
                         <h4 className="font-bold text-text-primary">{s.title}</h4>
                         <p className="text-sm text-text-secondary line-clamp-1 mt-1">{s.excerpt}</p>
                      </div>
                    ))}
                  </div>
               </div>
             )}
           </div>
         )}
      </div>
    </div>
  );
};
