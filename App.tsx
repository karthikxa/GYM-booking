
import React, { useState, useEffect, useRef } from 'react';
import { ViewType, ActiveBooking, Equipment, Trainer, GymClass } from './types';
import { MOCK_EQUIPMENT, MOCK_TRAINERS, MOCK_CLASSES, DEMO_MEMBER } from './constants';
import { parseTimeToMinutes } from './utils/timeUtils';

const Icons = {
  Zap: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  ArrowLeft: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Check: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Clock: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  User: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
  Wave: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Dumbbell: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>,
  Users: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Coach: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Z"/><path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3Z"/></svg>,
};

const convert24to12 = (time24: string) => {
  if (!time24) return "";
  let [hours, minutes] = time24.split(':').map(Number);
  if (isNaN(hours) || isNaN(minutes)) return time24;
  const modifier = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${modifier}`;
};

const convert12to24 = (time12: string) => {
  if (!time12) return "09:00";
  const parts = time12.split(' ');
  if (parts.length < 2) return time12.includes(':') ? time12 : "09:00";
  const [time, modifier] = parts;
  let [hours, minutes] = time.split(':').map(Number);
  if (modifier === 'PM' && hours < 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};

const ManualTimeInput = ({ value, onChange, label }: { value: string, onChange: (val: string) => void, label: string }) => {
  const [localVal, setLocalVal] = useState(convert12to24(value));
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (document.activeElement !== inputRef.current) setLocalVal(convert12to24(value)); }, [value]);
  const commit = () => { onChange(convert24to12(localVal)); };
  return (
    <div className="flex-1 space-y-1.5">
      <label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.2em] block ml-1">{label}</label>
      <div className="relative group/input">
        <input 
          ref={inputRef} type="time" value={localVal}
          onChange={(e) => setLocalVal(e.target.value)}
          onBlur={commit}
          className="w-full bg-gray-50/80 text-black border border-gray-200/50 rounded-xl px-4 py-3.5 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-black/5 transition-all appearance-none"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-20 text-black"><Icons.Clock /></div>
      </div>
    </div>
  );
};

interface UnifiedCardProps {
  key?: React.Key;
  item: any;
  type: 'EQUIPMENT' | 'TRAINER' | 'CLASS';
  range: { start: string, end: string };
  onTimeChange: (id: string, field: 'start' | 'end', val: string) => void;
  onBook: (id: string, name: string, type: 'EQUIPMENT' | 'TRAINER' | 'CLASS') => void;
}

const UnifiedCard = ({ item, type, range, onTimeChange, onBook }: UnifiedCardProps) => {
  const badgeText = type === 'EQUIPMENT' ? item.category : type === 'TRAINER' ? item.specialty : item.category;
  
  return (
    <div className="bg-white flex flex-col h-full rounded-[32px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
      <div className="h-64 relative overflow-hidden shrink-0">
        <img src={item.imageUrl} className="w-full h-full object-cover brightness-[0.95]" alt={item.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
        
        <div className="absolute bottom-6 left-8 right-8">
          <div className="text-[9px] font-black text-[#6B8D00] uppercase tracking-[0.4em] mb-1.5">{badgeText}</div>
          <h3 className="text-3xl font-black text-black uppercase tracking-tighter leading-tight drop-shadow-sm">{item.name}</h3>
          {type === 'CLASS' && (
            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold mt-1">
              <Icons.User /> {item.instructor}
            </div>
          )}
        </div>
      </div>

      <div className="p-9 flex flex-col flex-1">
        <div className="space-y-8 flex-1">
          <div className="grid grid-cols-2 gap-4">
             <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50">
               <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Tier</div>
               <div className="text-xs font-black text-gray-900 uppercase tracking-[0.15em]">Platinum</div>
             </div>
             <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50">
               <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Access</div>
               <div className="text-xs font-black text-[#6B8D00] uppercase tracking-[0.15em]">Available</div>
             </div>
          </div>
          <div className="flex gap-4">
            <ManualTimeInput label="Slot Entry" value={range.start} onChange={(v) => onTimeChange(item.id, 'start', v)} />
            <ManualTimeInput label="Slot Exit" value={range.end} onChange={(v) => onTimeChange(item.id, 'end', v)} />
          </div>
        </div>
        <button 
          onClick={() => onBook(item.id, item.name, type)} 
          className="w-full mt-12 py-5 bg-[#080808] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.5em] transition-all hover:bg-black active:scale-[0.98] shadow-xl"
        >
          Confirm Access
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('HOME');
  const [notification, setNotification] = useState<string | null>(null);
  
  const [activeBookings, setActiveBookings] = useState<ActiveBooking[]>(() => {
    const saved = localStorage.getItem('zodzy_bookings');
    let data = saved ? JSON.parse(saved) : [
      { id: 'mock-1', type: 'EQUIPMENT', name: 'Treadmill 1', time: '06:00 PM - 06:30 PM' },
      { id: 'mock-2', type: 'TRAINER', name: 'Priya Mani', time: '08:00 AM - 09:00 AM' }
    ];
    // Initially sort by time
    return data.sort((a: ActiveBooking, b: ActiveBooking) => {
      const timeA = parseTimeToMinutes(a.time.split(' - ')[0]);
      const timeB = parseTimeToMinutes(b.time.split(' - ')[0]);
      return timeA - timeB;
    });
  });

  const [localTimes, setLocalTimes] = useState<Record<string, { start: string, end: string }>>({});

  useEffect(() => {
    localStorage.setItem('zodzy_bookings', JSON.stringify(activeBookings));
  }, [activeBookings]);

  useEffect(() => {
    const initialTimes: Record<string, { start: string, end: string }> = {};
    MOCK_EQUIPMENT.forEach(e => initialTimes[e.id] = { start: "06:00 AM", end: "06:30 AM" });
    MOCK_TRAINERS.forEach(t => initialTimes[t.id] = { start: "07:00 AM", end: "08:00 AM" });
    MOCK_CLASSES.forEach(c => initialTimes[c.id] = { start: "10:00 AM", end: "11:00 AM" });
    setLocalTimes(initialTimes);
  }, []);

  const handleViewChange = (view: ViewType) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateLocalTime = (id: string, field: 'start' | 'end', val: string) => {
    setLocalTimes(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: val }
    }));
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const bookRange = (id: string, name: string, type: 'EQUIPMENT' | 'TRAINER' | 'CLASS') => {
    const range = localTimes[id];
    if (!range) return;
    try {
      const startMins = parseTimeToMinutes(range.start);
      const endMins = parseTimeToMinutes(range.end);
      if (endMins <= startMins) {
        alert("Session conflict: End time must be after start time.");
        return;
      }
      
      const newBooking: ActiveBooking = { id: `${id}-${Date.now()}`, type, name, time: `${range.start} - ${range.end}` };
      
      // Add and sort by timing before updating state
      setActiveBookings(prev => {
        const updated = [...prev, newBooking];
        return updated.sort((a, b) => {
          const timeA = parseTimeToMinutes(a.time.split(' - ')[0]);
          const timeB = parseTimeToMinutes(b.time.split(' - ')[0]);
          return timeA - timeB;
        });
      });
      
      showToast(`${name} Reserved`);
      setTimeout(() => handleViewChange('ALL_SESSIONS'), 300);
    } catch (e) { alert("Invalid time format."); }
  };

  const getHeaderTitle = () => {
    switch(activeView) {
      case 'TRAINER_BOOKING': return "BOOK COACHING";
      case 'CLASS_BOOKING': return "BOOK CLASS";
      case 'EQUIPMENT_BOOKING': return "BOOK EQUIPMENT";
      case 'ALL_SESSIONS': return "SESSIONS LOG";
      default: return "ELITE";
    }
  };

  return (
    <div className="min-h-screen selection:bg-[#D7FF35] selection:text-black bg-black">
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] animate-in">
          <div className="bg-[#D7FF35] text-black px-10 py-5 rounded-full shadow-[0_20px_40px_rgba(215,255,53,0.3)] flex items-center gap-4 font-black uppercase text-[10px] tracking-[0.3em]">
            <Icons.Check /> {notification}
          </div>
        </div>
      )}

      {/* High-End Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] px-10 py-7 transition-all duration-700 backdrop-blur-3xl border-b bg-black/80 border-white/5">
        <div className="max-w-[1700px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-20">
            <div className="hidden lg:flex items-center gap-12">
              <button onClick={() => handleViewChange('HOME')} className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all ${activeView === 'HOME' ? 'text-[#D7FF35]' : 'text-gray-500 hover:text-white'}`}>Home</button>
              <button onClick={() => handleViewChange('TRAINER_BOOKING')} className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all ${activeView === 'TRAINER_BOOKING' ? 'text-[#D7FF35]' : 'text-gray-500 hover:text-white'}`}>Coaches</button>
              <button onClick={() => handleViewChange('CLASS_BOOKING')} className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all ${activeView === 'CLASS_BOOKING' ? 'text-[#D7FF35]' : 'text-gray-500 hover:text-white'}`}>Programs</button>
              <button onClick={() => handleViewChange('EQUIPMENT_BOOKING')} className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all ${activeView === 'EQUIPMENT_BOOKING' ? 'text-[#D7FF35]' : 'text-gray-500 hover:text-white'}`}>Facilities</button>
              <button onClick={() => handleViewChange('ALL_SESSIONS')} className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all ${activeView === 'ALL_SESSIONS' ? 'text-[#D7FF35]' : 'text-gray-500 hover:text-white'}`}>History</button>
            </div>
          </div>
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-5">
               <div className="text-right hidden sm:block">
                  <div className="text-[8px] font-black text-[#D7FF35] uppercase tracking-[0.4em] leading-none mb-1.5 opacity-60">Elite Access</div>
                  <div className="text-sm font-black uppercase tracking-tighter leading-none text-white">{DEMO_MEMBER.name}</div>
               </div>
               <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 border border-blue-400/20 flex items-center justify-center text-sm font-black text-white shadow-2xl">
                  {DEMO_MEMBER.name[0]}
               </div>
            </div>
          </div>
        </div>
      </nav>

      <div className={`min-h-screen ${activeView !== 'HOME' ? 'pt-24' : ''}`}>
        {activeView === 'HOME' && (
          <div className="animate-in w-full">
            <section className="relative w-full h-screen flex flex-col justify-center items-start overflow-hidden bg-black px-10 md:px-24">
              <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=2400" className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105" alt="Gym" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
              
              <div className="relative z-20 max-w-7xl w-full">
                 <h1 className="text-[5rem] md:text-[11rem] font-black text-white leading-none tracking-tighter uppercase mb-6 animate-title">
                    BEYOND <br /> <span className="text-[#D7FF35]">LIMITS</span>
                 </h1>
                 <p className="text-gray-400 font-medium text-xl md:text-2xl max-w-xl mb-12 leading-relaxed opacity-80 animate-in" style={{ animationDelay: '0.2s' }}>
                    Architecting high-performance environments for those who demand more from their physique and mind.
                 </p>
                 
                 <div className="space-y-4 mb-16 animate-in" style={{ animationDelay: '0.4s' }}>
                    <button onClick={() => handleViewChange('EQUIPMENT_BOOKING')} className="bg-[#D7FF35] text-black px-12 py-7 rounded-full font-black uppercase text-[12px] tracking-[0.4em] flex items-center gap-10 hover:bg-white transition-all shadow-3xl">
                        BOOK YOUR SCHEDULE FOR YOUR GYMS <Icons.Zap />
                    </button>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] ml-6 opacity-60">
                      Smart Scheduling • Peak Optimization • Zero Latency
                    </p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl animate-in" style={{ animationDelay: '0.6s' }}>
                    <div 
                      onClick={() => handleViewChange('TRAINER_BOOKING')}
                      className="group bg-white/5 hover:bg-white/10 border border-white/10 p-10 rounded-[32px] transition-all cursor-pointer hover:-translate-y-2 active:scale-95"
                    >
                      <div className="w-14 h-14 bg-[#D7FF35] rounded-2xl flex items-center justify-center text-black mb-6 shadow-xl group-hover:scale-110 transition-transform">
                        <Icons.Coach />
                      </div>
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Book Coaching</h3>
                      <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Elite personalized training sessions with certified professionals.</p>
                    </div>

                    <div 
                      onClick={() => handleViewChange('CLASS_BOOKING')}
                      className="group bg-white/5 hover:bg-white/10 border border-white/10 p-10 rounded-[32px] transition-all cursor-pointer hover:-translate-y-2 active:scale-95"
                    >
                      <div className="w-14 h-14 bg-[#D7FF35] rounded-2xl flex items-center justify-center text-black mb-6 shadow-xl group-hover:scale-110 transition-transform">
                        <Icons.Users />
                      </div>
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Book Class</h3>
                      <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">High-energy group programs designed for maximum output.</p>
                    </div>

                    <div 
                      onClick={() => handleViewChange('EQUIPMENT_BOOKING')}
                      className="group bg-white/5 hover:bg-white/10 border border-white/10 p-10 rounded-[32px] transition-all cursor-pointer hover:-translate-y-2 active:scale-95"
                    >
                      <div className="w-14 h-14 bg-[#D7FF35] rounded-2xl flex items-center justify-center text-black mb-6 shadow-xl group-hover:scale-110 transition-transform">
                        <Icons.Dumbbell />
                      </div>
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Book Equipment</h3>
                      <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Reserved access to specialized performance facilities.</p>
                    </div>
                 </div>
              </div>
            </section>
          </div>
        )}

        {activeView !== 'HOME' && (
          <div className="animate-in flex flex-col min-h-screen">
            
            {/* Professional Luxury Header */}
            <div className="bg-[#121808] w-full pt-20 pb-24 px-10 md:px-24 shadow-3xl relative z-20 overflow-hidden border-b border-white/5">
               {/* Sophisticated Background Text Overlay */}
               <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
                  <span className="text-[25rem] font-black uppercase tracking-tighter whitespace-nowrap text-white leading-none">{activeView.split('_')[0]}</span>
               </div>
               
               <div className="max-w-[1500px] mx-auto relative z-10">
                  <header className="flex flex-col items-start gap-10">
                     <button 
                        onClick={() => handleViewChange('HOME')} 
                        className="flex items-center gap-3 font-black uppercase text-[9px] tracking-[0.4em] bg-white/5 backdrop-blur-md px-8 py-3.5 rounded-full text-white/60 transition-all border border-white/10 hover:text-white hover:bg-white/10"
                     >
                       <Icons.ArrowLeft /> 
                       <span>Home Navigation</span>
                     </button>
                     <h2 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-none text-[#D7FF35] opacity-90">{getHeaderTitle()}</h2>
                  </header>
               </div>
            </div>

            {/* Main Content Interface with WHITE BACKGROUND */}
            <div className="flex-1 flex flex-col bg-white">
              <div className="flex-1 flex max-w-[1900px] mx-auto w-full px-6 md:px-16 py-24">
                <div className="flex-1 px-10 md:px-20">
                    {activeView === 'ALL_SESSIONS' ? (
                      <div className="space-y-24">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {[
                            { label: 'Logged Sessions', val: activeBookings.length, detail: 'Valid Access' },
                            { label: 'Logged Equipment', val: activeBookings.filter(b => b.type === 'EQUIPMENT').length, detail: 'Facility Usage' },
                            { label: 'Total Coaches Available', val: MOCK_TRAINERS.length, detail: 'Active Support' }
                          ].map((s, i) => (
                            <div key={i} className="bg-gray-50 p-12 rounded-[40px] border border-gray-100 shadow-sm animate-in" style={{ animationDelay: `${i * 0.1}s` }}>
                               <div className="text-5xl font-black mb-3 text-black tracking-tighter">{s.val}</div>
                               <div className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">{s.label}</div>
                               <div className="text-[8px] font-bold text-[#6B8D00] uppercase tracking-widest opacity-60">{s.detail}</div>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
                          {activeBookings.length === 0 ? (
                            <div className="col-span-full py-64 text-center border border-gray-100 rounded-[64px] bg-gray-50/50">
                               <h2 className="text-4xl font-black uppercase text-gray-200 tracking-widest">No Historical Data Found</h2>
                            </div>
                          ) : (
                            activeBookings.map((b, idx) => (
                              <div key={b.id} className="bg-white p-12 rounded-[48px] flex flex-col justify-between min-h-[420px] border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.04)] animate-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                                <div>
                                  <div className="flex justify-between items-center mb-12">
                                     <span className="text-[9px] font-black uppercase bg-black text-white px-8 py-3 rounded-full tracking-[0.3em]">{b.type}</span>
                                     <button onClick={() => setActiveBookings(prev => prev.filter(x => x.id !== b.id))} className="w-11 h-11 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all shadow-sm"><Icons.Trash /></button>
                                  </div>
                                  <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 text-black leading-tight">{b.name}</h3>
                                </div>
                                <div className="mt-14 bg-gray-900 text-white p-10 rounded-[32px] flex items-center justify-between border border-gray-800 shadow-lg">
                                   <div className="flex items-center gap-5">
                                      <Icons.Clock />
                                      <span className="text-lg font-black uppercase tracking-widest">{b.time}</span>
                                   </div>
                                   <div className="bg-[#D7FF35] text-black p-3 rounded-full shadow-2xl"><Icons.Check /></div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
                        {activeView === 'EQUIPMENT_BOOKING' && MOCK_EQUIPMENT.map((item, idx) => <div key={item.id} className="animate-in" style={{ animationDelay: `${idx * 0.05}s` }}><UnifiedCard item={item} type="EQUIPMENT" range={localTimes[item.id] || { start: '', end: '' }} onTimeChange={updateLocalTime} onBook={bookRange} /></div>)}
                        {activeView === 'TRAINER_BOOKING' && MOCK_TRAINERS.map((item, idx) => <div key={item.id} className="animate-in" style={{ animationDelay: `${idx * 0.05}s` }}><UnifiedCard item={item} type="TRAINER" range={localTimes[item.id] || { start: '', end: '' }} onTimeChange={updateLocalTime} onBook={bookRange} /></div>)}
                        {activeView === 'CLASS_BOOKING' && MOCK_CLASSES.map((item, idx) => <div key={item.id} className="animate-in" style={{ animationDelay: `${idx * 0.05}s` }}><UnifiedCard item={item} type="CLASS" range={localTimes[item.id] || { start: '', end: '' }} onTimeChange={updateLocalTime} onBook={bookRange} /></div>)}
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
