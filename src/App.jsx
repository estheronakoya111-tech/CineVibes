import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Search from "./components/Search";
import MovieGrid from "./components/MovieGrid";
import Footer from './components/Footer';
import { movies } from "./data/movieData";

const App = () => {
  const [filteredMovies, setFilteredMovies] = useState(movies);
  const { hash } = useLocation();

  useEffect(() => {
    AOS.init({ duration: 1000, once: false, easing: 'ease-out-quad' });
  }, []);

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="bg-[#020617] min-h-screen text-white overflow-x-hidden selection:bg-purple-500/30">
      <Navbar />
      <div className="relative">
        <Hero />
        <div className="absolute -bottom-10 left-0 w-full z-50" data-aos="fade-up" data-aos-delay="200">
          <Search movies={movies} onFilter={setFilteredMovies} />
        </div>
      </div>

      <main id='boom' className="max-w-[1400px] mx-auto px-8 pt-32 pb-20">
        <MovieGrid movies={filteredMovies} />
      </main>
      <Footer />
    </div>
  );
};

export default App;