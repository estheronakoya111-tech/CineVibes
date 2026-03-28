import React, { useState, useEffect } from "react";
import { Star, PlayCircle, X, Clock, Globe, Plus, Check, AlertCircle, ExternalLink } from "lucide-react";

const MovieGrid = ({ movies }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  
  // --- THE MEMORY STATE ---
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("boom-watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("boom-watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = (movie) => {
    if (watchlist.find((m) => m.id === movie.id)) {
      setWatchlist(watchlist.filter((m) => m.id !== movie.id));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-40">
        <h2 className="text-2xl text-slate-600 font-black italic uppercase tracking-widest">
          No Movies Found
        </h2>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* --- MOVIE GRID --- */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => setSelectedMovie(movie)}
            className="group flex flex-col gap-5 cursor-pointer"
          >
            <div className="relative aspect-[2/3] rounded-[2.5rem] overflow-hidden border border-white/5 bg-[#0d1221] shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(168,85,247,0.25)]">
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#020617]/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                <div className="bg-purple-600 p-4 rounded-full scale-50 group-hover:scale-100 transition-transform duration-500 shadow-lg shadow-purple-500/50">
                  <PlayCircle className="text-white w-8 h-8" />
                </div>
              </div>
            </div>

            <div className="px-2">
              <h3 className="text-white font-black italic uppercase tracking-tighter text-xl leading-tight truncate group-hover:text-purple-400 transition-colors">
                {movie.title}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg">
                  <Star size={10} className="text-yellow-500 fill-current" />
                  <span className="text-white text-[10px] font-bold">
                    {movie.rating}
                  </span>
                </div>
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                  {movie.year} • {movie.genre?.[0] || "Drama"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- CINEMATIC MODAL (THE EDIT) --- */}
      {selectedMovie && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
          <div
            className="absolute inset-0 bg-[#020617]/95 backdrop-blur-xl"
            onClick={() => setSelectedMovie(null)}
          />

          <div className="relative w-full max-w-7xl bg-[#0d1221] border border-white/10 rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-y-auto max-h-[95vh] scrollbar-hide animate-in zoom-in duration-300">
            
            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute top-6 right-6 z-50 p-3 bg-black/60 hover:bg-red-500 text-white rounded-full transition-all shadow-xl backdrop-blur-md"
            >
              <X size={28} />
            </button>

            {/* FULL WIDTH TRAILER SECTION WITH RESTRICTION NOTICE */}
            <div className="w-full aspect-video bg-black relative group shadow-2xl">
              {/* Fallback image sits behind the iframe */}
              <img 
                src={selectedMovie.image} 
                className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl" 
                alt="" 
              />
              
              <iframe
                src={`${selectedMovie.trailerEmbed}?autoplay=1&mute=1&rel=0`}
                title={selectedMovie.title}
                className="relative z-10 w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>

              {/* RESTRICTION NOTICE OVERLAY */}
              <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-md">
                <div className="bg-[#020617]/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-2xl">
                  <div className="bg-yellow-500/20 p-2 rounded-full">
                    <AlertCircle size={20} className="text-yellow-500" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] text-white font-black uppercase tracking-widest">
                      Regional Restriction?
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium">
                      If the video is unavailable, try watching it directly on YouTube.
                    </p>
                  </div>
                  <a 
                    href={selectedMovie.trailerEmbed.replace('embed/', 'watch?v=')} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="ml-auto bg-purple-600 p-2 rounded-xl text-white hover:bg-purple-500 transition-all hover:scale-110"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* INFO SECTION BELOW VIDEO */}
            <div className="p-8 md:p-16 flex flex-col gap-10">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div className="flex flex-col gap-3">
                  <span className="text-purple-500 font-black italic uppercase tracking-[0.4em] text-[10px]">
                    Now Streaming
                  </span>
                  <h2 className="text-5xl md:text-7xl text-white font-black italic uppercase tracking-tighter leading-none">
                    {selectedMovie.title}
                  </h2>
                </div>
                
                <button 
                  onClick={() => toggleWatchlist(selectedMovie)}
                  className={`flex items-center justify-center gap-4 border px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all w-full lg:w-max active:scale-95 shadow-2xl ${
                    watchlist.find(m => m.id === selectedMovie.id)
                    ? 'bg-green-600 border-green-500 text-white'
                    : 'bg-purple-600 border-purple-500 text-white hover:bg-purple-500 shadow-purple-500/20'
                  }`}
                >
                  {watchlist.find(m => m.id === selectedMovie.id) ? (
                    <><Check size={20} /> In Watchlist</>
                  ) : (
                    <><Plus size={20} /> Add to Watchlist</>
                  )}
                </button>
              </div>

              {/* Stats Bar */}
              <div className="flex flex-wrap gap-6 border-y border-white/5 py-8">
                <div className="flex items-center gap-3 text-yellow-500 bg-yellow-500/10 px-5 py-2 rounded-xl text-sm font-black italic">
                  <Star size={18} fill="currentColor" /> {selectedMovie.rating}
                </div>
                <div className="flex items-center gap-3 text-slate-300 bg-white/5 px-5 py-2 rounded-xl text-sm font-bold uppercase italic">
                  <Clock size={18} className="text-purple-500" /> {selectedMovie.duration}
                </div>
                <div className="flex items-center gap-3 text-slate-300 bg-white/5 px-5 py-2 rounded-xl text-sm font-bold uppercase italic">
                  <Globe size={18} className="text-purple-500" /> {selectedMovie.country}
                </div>
              </div>

              {/* Description & Metadata Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2">
                  <p className="text-slate-300 leading-relaxed text-lg md:text-xl font-light italic opacity-80">
                    "{selectedMovie.description}"
                  </p>
                </div>
                
                <div className="flex flex-col gap-6">
                  <p className="text-white font-black text-[10px] uppercase tracking-[0.3em] opacity-40">
                    Available On
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {selectedMovie.whereToWatch?.map((platform) => (
                      <span
                        key={platform}
                        className="bg-white/5 border border-white/10 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-purple-600/20 hover:border-purple-500/50 transition-colors"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieGrid;