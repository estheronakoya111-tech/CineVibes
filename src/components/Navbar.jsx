import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; 
import { Menu, X, Film, Sparkles, User, LogOut } from "lucide-react";
import { supabase } from "../supabaseClient";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null); 
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/'); 
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Movies", path: "/#boom" },
    { name: "Watchlist", path: "/Watchlist" },
    { name: "Profile", path: "/profile" }, 
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-4 ${scrolled ? "mt-0" : "mt-4"}`}>
      <div className={`max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 border border-white/10 ${
        scrolled 
          ? "bg-black/80 backdrop-blur-xl shadow-2xl" 
          : "bg-white/5 backdrop-blur-md"
      }`}>
        
        {/* Left Section: Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-purple-600 p-2 rounded-lg group-hover:rotate-[360deg] transition-transform duration-700">
              <Film size={20} className="text-white" />
            </div>
            <h1 className="font-black text-2xl tracking-tighter bg-gradient-to-r from-purple-400 to-purple-700 bg-clip-text text-transparent uppercase">
              CINEVIBES
            </h1>
          </Link>
        </div>

        {/* Center Section: Navigation Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-xl ${
                location.pathname === link.path ? "text-white bg-white/10" : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-500 rounded-full"></span>
              )}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex p-2.5 rounded-xl bg-purple-500/5 border border-purple-500/20 text-purple-400/60">
            <Sparkles size={18} />
          </div>
          
          {/* SIGNIFY: The change is right here below */}
          {user ? (
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/10 hover:bg-red-500/20 hover:border-red-500/50 text-white text-xs font-bold rounded-xl transition-all active:scale-95"
            >
              <LogOut size={14} className="text-red-400" />
              <span className="hidden sm:inline uppercase tracking-tighter">Logout</span>
            </button>
          ) : (
            /* CLICKABLE SIGN IN LINK */
            <Link 
              to="/auth"
              className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer decoration-0"
            >
              <User size={14} />
              <span className="hidden sm:inline uppercase tracking-tighter">Sign In</span>
            </Link>
          )}

          <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-24 left-6 right-6 p-5 border border-white/10 rounded-3xl md:hidden flex flex-col gap-3 bg-slate-900/95 backdrop-blur-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`w-full text-left p-4 rounded-2xl text-lg font-bold ${
                location.pathname === link.path ? "bg-purple-600 text-white" : "text-gray-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
          {!user && (
            <Link 
              to="/auth" 
              onClick={() => setIsOpen(false)}
              className="w-full text-left p-4 rounded-2xl text-lg font-bold text-purple-400 bg-purple-500/10"
            >
              Sign In
            </Link>
          )}
          {user && (
            <button 
              onClick={handleLogout}
              className="w-full text-left p-4 rounded-2xl text-lg font-bold text-red-400 bg-red-500/10"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;