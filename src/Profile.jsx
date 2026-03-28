import React, { useState, useEffect } from "react";
import { User, Heart, Settings, LogOut, ShieldCheck, Mail, Bell, Lock } from "lucide-react";
import { supabase } from "./supabaseClient";
import Navbar from "./components/Navbar";
import { Link } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        setUser(session.user);
        const saved = localStorage.getItem("boom-watchlist");
        if (saved) setWatchlist(JSON.parse(saved));
      }
      setLoading(false);
    };
    getUser();
  }, []);

  const handleFeatureNotice = (feature) => {
    alert(`${feature} settings will be available in the V2 update!`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="animate-pulse text-purple-500 font-black tracking-widest uppercase">
          Verifying Access...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center px-6 text-center">
        <Navbar />
        <div className="p-6 bg-purple-600/10 rounded-full mb-6 border border-purple-500/10">
          <Lock className="text-purple-500" size={40} />
        </div>
        <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">
          Members Only Vibe
        </h2>
        <p className="text-slate-400 max-w-sm mb-8 italic">
          "This space is reserved for our elite members. Please sign in to view your curated collection."
        </p>
        <Link 
          to="/auth" 
          className="px-8 py-4 bg-purple-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-purple-700 transition-all"
        >
          Take Me to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-purple-500/30">
      <Navbar />
      
      {/* HEADER SECTION - No Border, Pure Gradient */}
      <div className="relative h-64 md:h-80 w-full bg-gradient-to-b from-purple-900/20 via-transparent to-[#020617]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 -mt-24 md:-mt-32 relative z-10 pb-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          
          {/* LEFT COLUMN: THE VIP CARD */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="bg-[#0d1221]/50 backdrop-blur-xl border border-white/5 rounded-[3rem] p-8 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
              
              <div className="flex flex-col items-center text-center gap-6">
                <div className="relative">
                  <img 
                    src={user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user.email}&background=6b21a8&color=fff`} 
                    className="w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-purple-600/50 shadow-[0_0_50px_rgba(168,85,247,0.2)] object-cover"
                    alt="User"
                  />
                  <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-4 border-[#0d1221] rounded-full"></div>
                </div>

                <div>
                  <h1 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter">
                    {user.user_metadata?.full_name || user.email.split('@')[0]}
                  </h1>
                  <p className="text-purple-500/80 font-black text-[9px] md:text-[10px] uppercase tracking-[0.4em] mt-2">
                    CineVibes Elite Member
                  </p>
                </div>

                <div className="flex gap-4 my-2">
                  <button onClick={() => handleFeatureNotice('Mail')} className="p-3 bg-white/[0.03] rounded-2xl hover:bg-purple-600/20 text-slate-400 hover:text-purple-400 transition-all">
                    <Mail size={18} />
                  </button>
                  <button onClick={() => handleFeatureNotice('Settings')} className="p-3 bg-white/[0.03] rounded-2xl hover:bg-purple-600/20 text-slate-400 hover:text-purple-400 transition-all">
                    <Settings size={18} />
                  </button>
                  <button onClick={() => handleFeatureNotice('Notifications')} className="p-3 bg-white/[0.03] rounded-2xl hover:bg-purple-600/20 text-slate-400 hover:text-purple-400 transition-all">
                    <Bell size={18} />
                  </button>
                </div>

                <button 
                  onClick={handleLogout}
                  className="w-full py-4 bg-red-500/[0.08] text-red-400/80 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all mt-4"
                >
                  Secure Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: THE DASHBOARD */}
          <div className="w-full lg:w-2/3 flex flex-col gap-12">
            
            <div className="flex flex-col gap-4 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter leading-none">
                WE VALUE YOU, <br className="hidden md:block" />
                <span className="text-purple-600 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]">{user.user_metadata?.full_name?.split(' ')[0] || "ESTHER"}</span>
              </h2>
              <p className="text-slate-400/70 text-sm md:text-lg font-light italic mx-auto lg:mx-0 max-w-lg">
                "Thank you for being part of the community. Your curated vibe is waiting for you below."
              </p>
            </div>

            {/* WATCHLIST STATS - Minimalist style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] flex items-center gap-6 group hover:bg-white/[0.04] transition-all">
                <div className="bg-purple-600/10 p-4 rounded-2xl text-purple-500">
                   <Heart size={24} />
                </div>
                <div>
                  <p className="text-2xl font-black">{watchlist.length}</p>
                  <p className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em]">Movies Hearted</p>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] flex items-center gap-6 group hover:bg-white/[0.04] transition-all">
                <div className="bg-blue-600/10 p-4 rounded-2xl text-blue-500">
                   <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-2xl font-black uppercase">Verified</p>
                  <p className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em]">Member Status</p>
                </div>
              </div>
            </div>

            {/* WATCHLIST PREVIEW - Removed the purple vertical line */}
            <div className="flex flex-col gap-8">
              <h3 className="text-lg font-black italic uppercase tracking-[0.3em] text-slate-200">
                My Hearted Collection
              </h3>

              {watchlist.length > 0 ? (
                <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
                  {watchlist.map(movie => (
                    <div key={movie.id} className="min-w-[160px] group flex flex-col gap-4">
                      <div className="aspect-[2/3] rounded-[2rem] overflow-hidden relative shadow-2xl">
                        <img src={movie.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60"></div>
                      </div>
                      <p className="text-[10px] font-bold italic uppercase truncate text-slate-400 px-2 tracking-wider text-center">
                        {movie.title}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-20 bg-white/[0.01] border border-dashed border-white/5 rounded-[3rem] text-center">
                   <p className="text-slate-600 font-black italic uppercase text-[10px] tracking-[0.4em]">Empty Vibe</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;