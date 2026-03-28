
import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Trash2, Film } from 'lucide-react';

const Watchlist = () => {
    const [savedMovies, setSavedMovies] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('boom-watchlist') || '[]');
        setSavedMovies(saved);
    }, []);


  return (
    <div className='bg-[#020617] min-h-screen text-white'>
     <Navbar/>
     <main className='max-w-6xl mx-auto px-6 pt-32 pb-20'>
        <h1
        className='
        text-5xl font-black italic uppercase tracking-tighter mb-10
        '
        >
        YOUR WATCHLIST    <span className='  text-purple-600'>.</span>
        </h1>
        
        {savedMovies.length > 0 ? (
  <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
    {savedMovies.map((movie) => (
      <div key={movie.id} className='group relative'>
        <div className='aspect-[2/3] rounded-2xl overflow-hidden border border-white/10'>
          <img src={movie.image} alt={movie.title} className='w-full h-full object-cover' />
        </div>
        <h3 className='mt-3 font-bold uppercase text-sm'>
          {movie.title}
        </h3>
      </div>
    ))}
  </div>
) : (
  <div className='py-20 text-center opacity-30'>
    <Film className='mx-auto mb-4' size={48} />
    <p className='font-bold uppercase tracking-widest'>Nothing saved yet</p>
  </div>
)}
     </main>
     <Footer/>
    </div>
  )
}

export default Watchlist