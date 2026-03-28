import React, { useState, useEffect } from 'react';
import { Star, Check, Flame, BookmarkPlus, Clock, Users, PlayCircle, X } from 'lucide-react';
import { movies } from '../data/movieData';
import AOS from 'aos';

const Hero = () => {
  const [featured, setFeatured] = useState(movies[0]);
  const [isWatchlisted, setIsWatchlisted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    
    // Select Movie of the Day
    const today = new Date();
    const dateSeed = today.getFullYear() + (today.getMonth() + 1) + today.getDate();
    const movieIndex = dateSeed % movies.length; 
    const dailyMovie = movies[movieIndex];
    setFeatured(dailyMovie);

    // Sync Watchlist State
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setIsWatchlisted(saved.some(m => m.id === dailyMovie.id));
  }, []);

  const toggleWatchlist = () => {
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    let updated = isWatchlisted 
      ? saved.filter(m => m.id !== featured.id) 
      : [...saved, featured];
    
    localStorage.setItem('watchlist', JSON.stringify(updated));
    setIsWatchlisted(!isWatchlisted);
  };

  return (
    <section className=" relative min-h-screen w-full flex items-center justify-center  pt-24 pb-12 px-4 md:px-10 overflow-hidden">
      
      {/* AMBIENT BLURRED BACKGROUND 
      <div className=" absolute  z-0 pointer-events-none">
        <img src={featured.image} className="w-full h-full object-cover opacity-10 blur-3xl" alt="" />
      </div> */}

      {/* MAIN CARD CONTAINER: Background changed to #020617/90 to rhyme with Search Bar */}
      <div className="relative z-10 w-full bg-[#020617]/90 max-w-6xl flex flex-col lg:flex-row  border border-white/5 rounded-[3rem] overflow-hidden lg:h-[680px] shadow-2xl transition-all">
        
        {/* 1. CONTENT SECTION: lg:w-1/2 added to keep layout balanced and stop title from pushing sideways */}
        <div className="flex-1 lg:w-1/2 p-8 md:p-16 flex flex-col items-center lg:items-start text-center lg:text-left lg:overflow-y-auto custom-scrollbar">
          
          {/* TOP BADGE */}
          <div className="flex items-center gap-2 mb-6 shrink-0">
            <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <Flame size={12} fill="currentColor" /> Recommendation of the Day
            </span>
          </div>

          {/* MOVIE TITLE: max-w-full and line-clamp used to keep long titles like "The Manipulated" stable */}
          <h1 className="text-5xl md:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.85] mb-6 shrink-0 max-w-full break-words">
            {featured.title}
          </h1>

          {/* RATINGS & STATS */}
          <div className="flex items-center gap-4 mb-8 text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest shrink-0">
            <span className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded">
                <Star size={14} fill="currentColor" /> {featured.rating}
            </span>
            <span>{featured.year}</span>
            <span className="px-3 border-l border-white/10 uppercase">{featured.country}</span>
            <span className="px-2 py-0.5 border border-white/20 rounded text-[9px]">4K</span>
          </div>

          {/* DESCRIPTION */}
          <div className="mb-6 max-w-lg">
            <p className="text-slate-300 text-sm md:text-lg leading-relaxed opacity-80 italic">
              {isExpanded ? `"${featured.description}"` : `"${featured.description.substring(0, 90)}..."`}
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-block ml-2 text-purple-400 font-black border-b border-purple-400/30 hover:text-white transition-all text-[10px] uppercase cursor-pointer"
              >
                {isExpanded ? "Less" : "See More"}
              </button>
            </p>
          </div>

          {/* METADATA: Now using Featured Genres and Director from movieData */}
          <div className="flex flex-col gap-6 mb-10 w-full shrink-0">
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
               {featured.genre?.map((tag) => (
                 <span key={tag} className="text-[10px] text-slate-400 px-3 py-1 bg-white/5 rounded-lg border border-white/10 uppercase">
                   {tag}
                 </span>
               ))}
            </div>

            <div className="flex items-center gap-8 border-t border-white/5 pt-6 justify-center lg:justify-start">
               <div className="flex items-center gap-3">
                 <Clock size={16} className="text-purple-500" />
                 <span className="text-xs font-bold text-white uppercase tracking-tighter italic">{featured.episodes || "12 Episodes"}</span>
               </div>
               <div className="flex items-center gap-3">
                 <Users size={16} className="text-purple-500" />
                 {/* Updated to use featured.director */}
                 <span className="text-xs font-bold text-white uppercase tracking-tighter italic">{featured.director}</span>
               </div>
            </div>
          </div>

          {/* BUTTON GROUP */}
          <div className="w-full flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-6 mt-auto pt-6 shrink-0">
            <button 
              onClick={toggleWatchlist}
              className={`w-full sm:w-auto px-10 py-4 font-black rounded-2xl border transition-all flex items-center justify-center gap-3 text-[10px] md:text-xs tracking-[0.2em] uppercase active:scale-95 shadow-2xl ${
                isWatchlisted 
                ? "bg-green-600 border-green-400 text-white" 
                : "bg-purple-600 border-purple-500 text-white shadow-purple-900/40"
              }`}
            >
              {isWatchlisted ? <Check size={20} /> : <BookmarkPlus size={20} />}
              {isWatchlisted ? "In Watchlist" : "Watchlist"}
            </button>
            
            <button 
              onClick={() => setShowTrailer(true)}
              className="flex items-center gap-2 text-white/50 hover:text-purple-400 text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer"
            >
              <PlayCircle size={22} /> Watch Trailer
            </button>
          </div>
        </div>

        {/* 2. IMAGE SECTION: lg:w-1/2 added to match the text side and keep card equal */}
        <div className="flex-1 lg:w-1/2 w-full lg:h-full relative overflow-hidden order-2 lg:order-none p-4 lg:p-0 shrink-0">
          <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full rounded-[2.5rem] lg:rounded-none overflow-hidden shadow-2xl lg:shadow-none">
            <img 
              src={featured.image} 
              alt={featured.title} 
              className="absolute inset-0 w-full h-full object-cover object-top" 
            />
            {/* Cinematic Blending: Using #020617 for perfect rhyme */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent lg:hidden" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-transparent to-transparent hidden lg:block" />
          </div>
        </div>

      </div>

      {/* DYNAMIC TRAILER MODAL: Now using featured.trailerEmbed */}
      {showTrailer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-in fade-in zoom-in duration-300">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.2)] border border-white/10">
            <button 
              onClick={() => setShowTrailer(false)}
              className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-red-500 rounded-full text-white transition-all cursor-pointer"
            >
              <X size={24} />
            </button>
           <iframe 
  className="w-full h-full"
  /* We swap the hardcoded link for your featured.trailerEmbed variable */
  /* Added ?autoplay=1&mute=1 to ensure it starts immediately like yesterday */
  src={`${featured.trailerEmbed}?autoplay=1&mute=1&enablejsapi=1&origin=${window.location.origin}`} 
  title={`${featured.title} | Official Trailer`}
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
></iframe>
          </div>
        </div>
      )}

      {/* CUSTOM SCROLLBAR FOR TEXT SECTION */}
<style jsx>{`
 .custom-scrollbar::-webkit-scrollbar { width: 4px; }
 .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #3b0764; border-radius: 10px; }
`}</style>   
    </section>
  );
};

export default Hero;