import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';

const Search = ({ movies = [], onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    // Safety check: if movies is undefined, don't run the filter
    if (!movies) return;

    const results = movies.filter((movie) => {
      const matchesSearch = movie.title?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = selectedRegion === 'All' || movie.country === selectedRegion;
      const matchesYear = selectedYear === 'All' || String(movie.year) === selectedYear;
      
      // Logic for Genre (Checks if your genre array contains the selection)
      const movieGenres = movie.genre || [];
      const matchesGenre = selectedGenre === 'All' || movieGenres.includes(selectedGenre);

      return matchesSearch && matchesRegion && matchesYear && matchesGenre;
    });
    
    if (onFilter) onFilter(results);
  }, [searchTerm, selectedRegion, selectedYear, selectedGenre, movies, onFilter]);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-6 ">
      {/* THE PERFECT RHYME: 
          We use bg-transparent + backdrop-blur-3xl. 
          This forces the search bar to "become" the color of the Hero image. 
      */}
      <div className="flex items-center bg-white/[0.01] backdrop-blur-3xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl focus-within:border-purple-500/50 transition-all duration-500">
        <SearchIcon className="text-gray-500 mr-4 w-6 h-6" />
        <input 
          type="text"
          placeholder="Search movies, k-dramas, or genres..."
          className="bg-transparent w-full text-white outline-none placeholder-gray-600 text-lg font-light"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`p-3 rounded-xl transition-all flex items-center justify-center ${
            isFilterOpen ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-400 hover:text-white'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* FILTER PANEL */}
      {isFilterOpen && (
        <div className="absolute top-24 left-6 right-6 bg-[#020617]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-10 shadow-3xl z-[100] animate-in fade-in slide-in-from-top-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Region Filter - Added Indian */}
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" /> Region
              </p>
              <div className="flex flex-wrap gap-2">
                {['All', 'Nigeria', 'American', 'South Korean', 'Indian'].map((r) => (
                  <button key={r} onClick={() => setSelectedRegion(r)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      selectedRegion === r ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-500 hover:text-white'
                    }`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Genre Filter */}
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" /> Genre
              </p>
              <div className="flex flex-wrap gap-2">
                {['All', 'Action', 'Sci-Fi', 'Romance', 'Comedy', 'Thriller'].map((g) => (
                  <button key={g} onClick={() => setSelectedGenre(g)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      selectedGenre === g ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-500 hover:text-white'
                    }`}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Year Filter */}
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" /> Year
              </p>
              <div className="flex flex-wrap gap-2">
                {['All', '2024', '2025', '2026'].map((y) => (
                  <button key={y} onClick={() => setSelectedYear(y)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      selectedYear === y ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-500 hover:text-white'
                    }`}>
                    {y}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Search;