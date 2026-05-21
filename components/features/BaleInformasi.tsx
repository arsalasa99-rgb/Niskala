import React, { useState, useEffect, useMemo } from 'react';
import { INFO_DATA } from '../../data/information';
import { Button } from '../Button';
import { Share2, Bookmark, MapPin, Clock, Building, X, ExternalLink, Filter, Search, ArrowLeft, CheckCircle, ChevronLeft, ChevronRight, Calendar as CalendarIcon, Briefcase, GraduationCap, Mail, MessageCircle, Globe } from 'lucide-react';
import { ScrollReveal } from '../Layout';
import { OpportunityItem } from '../../types';

// --- SUB-COMPONENT: APPLY SIMULATION MODAL ---
const ApplySimulationModal = ({ 
  item, 
  onClose 
}: { 
  item: OpportunityItem, 
  onClose: () => void 
}) => {
  const [stage, setStage] = useState<'LOADING' | 'READY'>('LOADING');
  const contact = item.contact_info || { method: 'WEB', value: '#', person_name: 'Admin' };

  useEffect(() => {
    // Simulate checking/redirecting
    const timer = setTimeout(() => {
      setStage('READY');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleProceed = () => {
    if (contact.method === 'WEB') window.open(contact.value, '_blank');
    if (contact.method === 'EMAIL') window.location.href = `mailto:${contact.value}?subject=Lamaran: ${item.title}`;
    if (contact.method === 'WHATSAPP') window.open(`https://wa.me/${contact.value}?text=Halo, saya tertarik dengan ${item.title}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl animate-scale-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>

        {stage === 'LOADING' ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 border-4 border-primary-main border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h3 className="font-bold text-lg text-text-primary">Menghubungkan...</h3>
            <p className="text-text-secondary text-sm">Sedang menyiapkan jalur pendaftaran resmi.</p>
          </div>
        ) : (
          <div className="text-center">
            {/* Icon based on method */}
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg ${
              contact.method === 'WHATSAPP' ? 'bg-green-100 text-green-600' :
              contact.method === 'EMAIL' ? 'bg-orange-100 text-orange-600' :
              contact.method === 'WALK_IN' ? 'bg-blue-100 text-blue-600' :
              'bg-blue-50 text-blue-600'
            }`}>
              {contact.method === 'WHATSAPP' && <MessageCircle size={32} />}
              {contact.method === 'EMAIL' && <Mail size={32} />}
              {contact.method === 'WEB' && <Globe size={32} />}
              {contact.method === 'WALK_IN' && <Building size={32} />}
            </div>

            <h3 className="font-bold text-xl text-text-primary mb-2">
              {contact.method === 'WEB' && 'Buka Website Resmi'}
              {contact.method === 'EMAIL' && 'Kirim Lamaran via Email'}
              {contact.method === 'WHATSAPP' && 'Hubungi Kontak Person'}
              {contact.method === 'WALK_IN' && 'Datang Langsung'}
            </h3>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 text-left">
              <p className="text-xs text-text-secondary uppercase font-bold mb-1">Tujuan</p>
              <p className="font-medium text-text-primary truncate">{contact.person_name || item.organization}</p>
              <p className="text-sm text-text-secondary font-mono bg-white p-2 rounded border border-gray-200 mt-2 break-all">
                {contact.value}
              </p>
            </div>

            {contact.method !== 'WALK_IN' ? (
              <Button fullWidth onClick={handleProceed} leftIcon={<ExternalLink size={18}/>}>
                Lanjutkan Sekarang
              </Button>
            ) : (
              <Button fullWidth onClick={onClose} variant="outline">
                Tutup & Catat Alamat
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const BaleInformasiScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'SEMUA' | 'BEASISWA' | 'LOWONGAN' | 'KEGIATAN'>('SEMUA');
  const [selectedOpportunity, setSelectedOpportunity] = useState<OpportunityItem | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  
  // Independent Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('Semua NTB');

  // --- CALENDAR STATE ---
  // Updated: Set default to April 2026 to show the specific requested event immediately
  const [currentDate, setCurrentDate] = useState(new Date('2026-04-01'));
  // Default selected date to 2026-04-02
  const [selectedDate, setSelectedDate] = useState<string>('2026-04-02');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSave = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (savedIds.includes(id)) {
      setSavedIds(prev => prev.filter(sid => sid !== id));
    } else {
      setSavedIds(prev => [...prev, id]);
    }
  };

  // --- CALENDAR LOGIC ---
  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  // Events grouped by date for the calendar
  const eventsByDate = useMemo(() => {
     const events: Record<string, OpportunityItem[]> = {};
     INFO_DATA.filter(i => i.type === 'KEGIATAN').forEach(item => {
        // deadline_date used as Event Date for 'KEGIATAN'
        // Ensure format matches key
        const key = item.deadline_date;
        if (events[key]) {
           events[key].push(item);
        } else {
           events[key] = [item];
        }
     });
     return events;
  }, []);

  const renderCalendar = () => {
     const days = daysInMonth(currentDate);
     const startDay = firstDayOfMonth(currentDate);
     const year = currentDate.getFullYear();
     const month = currentDate.getMonth() + 1;
     const monthStr = month < 10 ? `0${month}` : `${month}`;

     const grid = [];
     
     // Empty slots for start offset
     for (let i = 0; i < startDay; i++) {
        grid.push(<div key={`empty-${i}`} className="aspect-square" />);
     }

     // Day slots
     for (let d = 1; d <= days; d++) {
        const dayStr = d < 10 ? `0${d}` : `${d}`;
        const dateKey = `${year}-${monthStr}-${dayStr}`;
        const hasEvent = eventsByDate[dateKey] && eventsByDate[dateKey].length > 0;
        const isSelected = selectedDate === dateKey;
        
        // Check "Today" relative to actual current time, just for visual, but calendar focuses on 2026
        const realToday = new Date().toISOString().split('T')[0];
        const isToday = realToday === dateKey;

        grid.push(
           <button 
              key={d} 
              onClick={() => setSelectedDate(dateKey)}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all tap-active group ${
                 isSelected 
                 ? 'bg-primary-main text-white shadow-lg scale-105 z-10' 
                 : isToday 
                   ? 'bg-blue-50 text-blue-600 border border-blue-200'
                   : 'bg-white hover:bg-gray-50 text-text-primary'
              }`}
           >
              <span className={`text-sm font-bold ${isSelected ? 'scale-110' : ''}`}>{d}</span>
              
              {/* Event Indicator Dots - Make them clearly visible */}
              {hasEvent && (
                 <div className="flex gap-1 mt-1.5 justify-center">
                    {/* Primary Dot */}
                    <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-primary-main animate-pulse'}`} />
                    {/* Secondary Dot if multiple */}
                    {eventsByDate[dateKey].length > 1 && (
                       <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white/70' : 'bg-purple-400'}`} />
                    )}
                 </div>
              )}
           </button>
        );
     }

     return grid;
  };

  // --- FILTER LOGIC ---
  const filteredData = INFO_DATA.filter(o => {
     if (activeTab === 'KEGIATAN') {
        // If in Calendar mode, filtering is handled by date selection below
        // But if user uses search bar, we search across all events
        if (searchQuery) return o.type === 'KEGIATAN' && o.title.toLowerCase().includes(searchQuery.toLowerCase());
        return o.type === 'KEGIATAN';
     }
     
     if (activeTab !== 'SEMUA' && o.type !== activeTab) return false;
     if (searchQuery && !o.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
     if (locationFilter !== 'Semua NTB' && !o.location.includes(locationFilter)) return false;
     return true;
  });

  // Events to show in list below calendar
  const calendarListEvents = useMemo(() => {
     if (searchQuery) return filteredData; // Show search results if searching
     
     // STRICT LOGIC: Show events ONLY for the selected date
     if (selectedDate) {
        return eventsByDate[selectedDate] || [];
     }
     return [];
  }, [filteredData, selectedDate, searchQuery, currentDate, eventsByDate]);


  const FilterSheet = () => (
    <div className={`fixed inset-0 z-[60] transition-all duration-300 ${isFilterOpen ? 'visible' : 'invisible'}`}>
      <div 
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isFilterOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => setIsFilterOpen(false)}
      />
      <div className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-out ${isFilterOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-border-soft flex justify-between items-center">
             <h3 className="font-bold text-lg text-text-primary">Filter Peluang</h3>
             <button onClick={() => setIsFilterOpen(false)}><X className="text-text-secondary" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
             <div>
                <h4 className="font-bold text-sm text-text-secondary mb-3 uppercase">Lokasi</h4>
                <div className="space-y-2">
                   {["Semua NTB", "Mataram", "Lombok Tengah", "Lombok Timur", "Lombok Barat", "Lombok Utara"].map(loc => (
                      <label key={loc} className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all ${locationFilter === loc ? 'border-primary-main bg-primary-main/5 text-primary-dark' : 'border-border-soft hover:bg-gray-50'}`}>
                         <input 
                           type="radio" 
                           name="location" 
                           className="accent-primary-main w-4 h-4" 
                           checked={locationFilter === loc}
                           onChange={() => setLocationFilter(loc)}
                        />
                         <span className="text-sm font-medium">{loc}</span>
                      </label>
                   ))}
                </div>
             </div>
          </div>
          <div className="p-5 border-t border-border-soft bg-gray-50">
             <div className="flex justify-between items-center mb-4 text-xs text-text-secondary">
                <span>{filteredData.length} hasil ditemukan</span>
                <button onClick={() => { setLocationFilter('Semua NTB'); }} className="text-red-500 font-medium hover:underline">Reset</button>
             </div>
             <Button fullWidth onClick={() => setIsFilterOpen(false)}>Terapkan Filter</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const DetailView = ({ opportunity }: { opportunity: OpportunityItem }) => {
    const isSaved = savedIds.includes(opportunity.id);
    
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-slide-up flex flex-col">
         {/* Sticky Header */}
         <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-border-soft px-4 py-3 flex items-center gap-3 z-20">
            <button onClick={() => setSelectedOpportunity(null)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:scale-95">
               <ArrowLeft size={24} className="text-text-primary" />
            </button>
            <span className="font-bold text-lg text-text-primary truncate flex-1">{opportunity.type === 'KEGIATAN' ? 'Detail Acara' : 'Detail Peluang'}</span>
            <button onClick={(e) => toggleSave(e, opportunity.id)} className="p-2 rounded-full hover:bg-gray-100 text-text-secondary">
               <Bookmark size={24} className={isSaved ? "fill-primary-main text-primary-main" : ""} />
            </button>
         </div>
  
         <div className="flex-1 overflow-y-auto">
            {/* Banner/Header Info */}
            <div className="p-6 border-b border-gray-100 bg-gradient-to-b from-gray-50 to-white">
               <div className="flex flex-col items-center text-center">
                  <div className={`w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-bold mb-4 shadow-md ${opportunity.logo_color_class}`}>
                     <Building size={40} />
                  </div>
                  <h1 className="text-2xl font-extrabold text-text-primary mb-2 leading-tight">{opportunity.title}</h1>
                  <p className="text-lg text-text-secondary font-medium mb-4">{opportunity.organization}</p>
                  
                  <div className="flex flex-wrap justify-center gap-3 text-sm">
                     <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm text-text-secondary">
                        <MapPin size={14} className="text-primary-main"/> {opportunity.location}
                     </span>
                     <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm text-text-secondary">
                        <Clock size={14} className="text-blue-500"/> {opportunity.type === 'KEGIATAN' ? 'Event:' : 'Posted:'} {opportunity.deadline_date}
                     </span>
                  </div>
               </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 p-6 border-b border-gray-100">
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                   <p className="text-xs text-blue-600 font-bold uppercase mb-1">Kategori</p>
                   <p className="font-bold text-gray-800">{opportunity.type}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
                   <p className="text-xs text-green-600 font-bold uppercase mb-1">{opportunity.salary_range ? 'Gaji/Dana' : 'Biaya'}</p>
                   <p className="font-bold text-gray-800">{opportunity.salary_range || 'Gratis / Didanai'}</p>
                </div>
            </div>
  
            {/* Rich Content Area */}
            <div className="p-6 pb-32 space-y-8">
               {/* Summary */}
               <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-amber-900 text-sm font-medium leading-relaxed">
                  "{opportunity.summary_text}"
               </div>

               {/* HTML Content (Detailed Description) */}
               {opportunity.detail_text && (
                  <div className="prose prose-sm prose-headings:text-text-primary text-text-secondary">
                     <div dangerouslySetInnerHTML={{ __html: opportunity.detail_text }} />
                  </div>
               )}
  
               {/* Requirements List */}
               {opportunity.requirements_list && opportunity.requirements_list.length > 0 && (
                  <div>
                     <h3 className="font-bold text-lg text-text-primary mb-4 flex items-center gap-2">
                        <CheckCircle size={20} className="text-green-500" /> Syarat Utama
                     </h3>
                     <div className="grid gap-3">
                        {opportunity.requirements_list.map((req, i) => (
                           <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                              <span className="text-sm font-medium text-text-primary leading-relaxed">{req}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               )}
            </div>
         </div>
  
         {/* Footer Action */}
         <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border-soft shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-20 flex gap-3 safe-area-bottom">
            <Button 
               variant="outline" 
               className="w-14 shrink-0 flex items-center justify-center" 
               onClick={() => {
                  if (navigator.share) {
                     navigator.share({ title: opportunity.title, text: `Cek ${opportunity.title} di Pade.id!`, url: window.location.href });
                  }
               }}
            >
               <Share2 size={20} />
            </Button>
            <Button fullWidth onClick={() => setShowApplyModal(true)} className="shadow-lg shadow-primary-main/20">
               {opportunity.type === 'KEGIATAN' ? 'Daftar Acara' : 'Lamar Sekarang'} <ExternalLink size={18} className="ml-2"/>
            </Button>
         </div>

         {/* APPLY SIMULATION MODAL */}
         {showApplyModal && (
            <ApplySimulationModal 
               item={opportunity} 
               onClose={() => setShowApplyModal(false)} 
            />
         )}
      </div>
    );
  }

  const isScrolled = scrollY > 20;

  return (
    <div className="min-h-screen bg-cream-mid pb-20">
      {selectedOpportunity && <DetailView opportunity={selectedOpportunity} />}
      <FilterSheet />

      <div className={`sticky top-0 z-30 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-cream-mid py-4'}`}>
        <div className="px-4">
           {!isScrolled && (
              <ScrollReveal>
                 <div className="mb-4 flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary mb-1">Bale Informasi</h2>
                        <p className="text-text-secondary text-sm">Pusat peluang untuk perempuan Sasak.</p>
                    </div>
                    {/* Mode Toggle Button handled by tabs */}
                 </div>
              </ScrollReveal>
           )}
           
           {/* Tab Navigation */}
           <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-2">
              {[
                 { id: 'SEMUA', label: 'Semua', icon: null },
                 { id: 'BEASISWA', label: 'Beasiswa', icon: GraduationCap },
                 { id: 'LOWONGAN', label: 'Kerja', icon: Briefcase },
                 { id: 'KEGIATAN', label: 'Acara', icon: CalendarIcon }
              ].map(tab => (
                <button 
                  key={tab.id} 
                  onClick={() => { setActiveTab(tab.id as any); setSearchQuery(''); window.scrollTo(0,0); }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap tap-active border ${
                     activeTab === tab.id 
                     ? 'bg-primary-main text-white border-primary-main shadow-md' 
                     : 'bg-white text-text-secondary border-border-soft hover:bg-gray-50'
                  }`}
                >
                   {tab.icon && <tab.icon size={16} />}
                   {tab.label}
                </button>
              ))}
           </div>

           {/* Search & Filter Bar (Only show if NOT in calendar mode or explicitly searching) */}
           {activeTab !== 'KEGIATAN' && (
              <div className="flex gap-3 animate-fade-in">
                 <div className={`flex-1 transition-all duration-300 ${isScrolled ? 'bg-gray-100' : 'bg-white shadow-sm'} rounded-xl flex items-center px-4 py-3 border border-border-soft group focus-within:border-primary-main focus-within:ring-2 focus-within:ring-primary-main/10`}>
                    <Search className="w-5 h-5 text-gray-400 mr-3 group-focus-within:text-primary-main" />
                    <input 
                      placeholder="Cari peluang..."
                      className="bg-transparent outline-none w-full text-sm text-text-primary placeholder:text-gray-400"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                 </div>
                 <button 
                    onClick={() => setIsFilterOpen(true)}
                    className={`p-3 rounded-xl border border-border-soft active:scale-95 transition-transform ${isScrolled ? 'bg-gray-100 text-text-secondary' : 'bg-white text-primary-main shadow-sm'}`}
                 >
                    <Filter className="w-5 h-5" />
                    {locationFilter !== 'Semua NTB' && (
                       <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                    )}
                 </button>
              </div>
           )}
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <div className="px-4 py-2 space-y-3">
         
         {/* CALENDAR VIEW */}
         {activeTab === 'KEGIATAN' && !searchQuery ? (
            <div className="animate-fade-in space-y-6">
               {/* Calendar Widget */}
               <div className="bg-white rounded-3xl p-5 shadow-sm border border-border-soft">
                  <div className="flex justify-between items-center mb-6">
                     <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full text-text-secondary"><ChevronLeft size={20}/></button>
                     <h3 className="text-lg font-bold text-text-primary">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
                     <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full text-text-secondary"><ChevronRight size={20}/></button>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                     {['Mg','Sn','Sl','Rb','Km','Jm','Sb'].map(d => (
                        <span key={d} className="text-xs font-bold text-gray-400 uppercase">{d}</span>
                     ))}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1">
                     {renderCalendar()}
                  </div>
               </div>

               {/* Event List for Selected Date */}
               <div>
                  <h4 className="font-bold text-text-primary mb-3 px-2 flex items-center gap-2">
                     {selectedDate 
                        ? `Acara Tanggal ${selectedDate.split('-')[2]} ${monthNames[parseInt(selectedDate.split('-')[1])-1]}` 
                        : "Pilih Tanggal"}
                  </h4>
                  
                  {calendarListEvents.length === 0 ? (
                     <div className="text-center py-8 bg-white/50 rounded-2xl border border-dashed border-gray-300 animate-fade-in">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400">
                           <CalendarIcon size={20} />
                        </div>
                        <p className="text-text-secondary text-sm">Tidak ada kegiatan pada tanggal ini.</p>
                     </div>
                  ) : (
                     <div className="space-y-3">
                        {calendarListEvents.map((item, idx) => (
                           <ScrollReveal key={item.id} delay={idx * 50}>
                              <div 
                                 onClick={() => setSelectedOpportunity(item)}
                                 className="bg-white p-4 rounded-xl border border-border-soft shadow-sm hover:border-primary-main transition-all cursor-pointer flex gap-4 group active:scale-[0.98]"
                              >
                                 <div className={`w-14 h-14 rounded-xl shrink-0 flex flex-col items-center justify-center text-white font-bold shadow-sm group-hover:scale-105 transition-transform ${item.logo_color_class || 'bg-blue-500'}`}>
                                    <span className="text-xs uppercase">{monthNames[parseInt(item.deadline_date.split('-')[1])-1].substring(0,3)}</span>
                                    <span className="text-xl leading-none">{item.deadline_date.split('-')[2]}</span>
                                 </div>
                                 <div className="flex-1 min-w-0 py-0.5">
                                    <h4 className="font-bold text-text-primary truncate">{item.title}</h4>
                                    <p className="text-xs text-text-secondary mb-2">{item.organization}</p>
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                       <MapPin size={12}/> {item.location}
                                    </div>
                                 </div>
                              </div>
                           </ScrollReveal>
                        ))}
                     </div>
                  )}
               </div>
            </div>
         ) : (
            // LIST VIEW (Scholarships, Jobs, or Search Results)
            <div className="space-y-3">
               {filteredData.length === 0 ? (
                  <div className="text-center py-10 animate-fade-in">
                     <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <Search size={24} />
                     </div>
                     <p className="text-text-secondary font-medium">Tidak ditemukan hasil.</p>
                     <button onClick={() => { setSearchQuery(''); setLocationFilter('Semua NTB'); }} className="text-primary-main text-sm font-bold mt-2">Reset Filter</button>
                  </div>
               ) : (
                  filteredData.map((item, idx) => (
                     <ScrollReveal key={item.id} delay={idx * 50}>
                        <div 
                           onClick={() => setSelectedOpportunity(item)}
                           className="bg-white p-4 rounded-xl border border-border-soft shadow-sm hover-lift active:scale-[0.99] transition-all cursor-pointer relative overflow-hidden group"
                        >
                           <div className="flex gap-4">
                              <div className={`w-14 h-14 rounded-lg flex items-center justify-center shrink-0 text-xl font-bold shadow-sm ${item.logo_color_class || 'bg-gray-100 text-gray-500'}`}>
                                 <Building size={24} />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                 <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-text-primary text-base truncate pr-2">{item.title}</h3>
                                    <div onClick={(e) => toggleSave(e, item.id)} className="text-gray-300 hover:text-primary-main cursor-pointer tap-active p-1 -mt-1 -mr-1">
                                       <Bookmark size={20} className={savedIds.includes(item.id) ? "fill-primary-main text-primary-main" : ""} />
                                    </div>
                                 </div>
                                 
                                 <p className="text-sm font-medium text-text-secondary mb-2">{item.organization}</p>
                                 
                                 <div className="flex items-center gap-3 text-xs text-text-secondary mb-3">
                                    <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                                       <MapPin size={12} /> {item.location}
                                    </span>
                                    <span className="flex items-center gap-1">
                                       <Clock size={12} /> {item.posted_date}
                                    </span>
                                 </div>
         
                                 <div className="flex items-center gap-2">
                                    {item.is_urgent && (
                                       <span className="px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded-full uppercase tracking-wide">
                                          Segera
                                       </span>
                                    )}
                                    {item.is_new && (
                                       <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-wide">
                                          Baru
                                       </span>
                                    )}
                                    <span className="text-xs text-gray-400 ml-auto font-medium">
                                       {item.type === 'KEGIATAN' ? 'Event:' : 'Deadline:'} {item.deadline_date}
                                    </span>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </ScrollReveal>
                  ))
               )}
            </div>
         )}
      </div>
    </div>
  );
};