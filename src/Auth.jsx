import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";
import { Eye, EyeOff, Globe, Github } from "lucide-react"; // Added Github icon

const Auth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!isLogin && password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('Check your email for the confirmation link!');
        setIsLogin(true);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Updated to handle GitHub Login
  const handleGithubLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: window.location.origin }
    });
    if (error) alert(error.message);
  };

  return (
    <div className="min-h-screen bg-[#020617] flex font-sans text-white overflow-hidden">
      
      {/* Left Side: Cinematic Branding with Animated Logo */}
      <div className="hidden lg:flex lg:w-1/2 bg-cover bg-center relative" 
           style={{ backgroundImage: `url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070')` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-[#020617]"></div>
        <div className="relative z-10 flex flex-col justify-center px-24 space-y-3 group">
          
          <div className="flex items-center gap-4 transition-transform group-hover:scale-105 duration-300">
            <Globe className="text-purple-500 animate-spin-slow animate-pulse-slow" size={48} strokeWidth={1.5} />
            <h1 className="text-7xl font-extrabold text-white uppercase tracking-widest leading-none drop-shadow-lg animate-pulse-slow">
              CINE<span className="text-purple-400 group-hover:text-purple-300 transition-colors drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">VIBES</span>
            </h1>
          </div>
          
          <p className="text-base text-slate-400 max-w-sm font-medium leading-relaxed opacity-80 pl-16">
            Your personal sanctuary for tracking, discovering, and vibing with cinema.
          </p>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#020617] p-6 lg:p-12">
        
        <div className="bg-[#0f172a]/60 backdrop-blur-2xl rounded-[3.5rem] w-full max-w-[440px] p-10 lg:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5 relative z-10">
          
          <div className="text-center mb-8">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-1 italic">
              {isLogin ? 'Log In' : 'Sign Up'}
            </h2>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">
              {isLogin ? 'Access System' : 'Start Your Journey'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
              <input 
                type="email"
                placeholder="name@example.com"
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 py-4 px-6 rounded-2xl outline-none focus:border-purple-500 focus:bg-white/10 transition-all text-sm font-medium"
                required
              />
            </div>
            
            <div className="space-y-1 relative">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-2">Password</label>
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 py-4 px-6 rounded-2xl outline-none focus:border-purple-500 focus:bg-white/10 transition-all text-sm font-medium"
                required
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-10 text-slate-600 hover:text-purple-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {!isLogin && (
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-2">Confirm Identity</label>
                <input 
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 py-4 px-6 rounded-2xl outline-none focus:border-purple-500 focus:bg-white/10 transition-all text-sm font-medium"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 py-4 rounded-2xl font-black uppercase italic tracking-widest hover:brightness-110 transition-all active:scale-95 text-white shadow-xl shadow-purple-500/20 mt-4 text-sm"
            >
              {loading ? 'Processing...' : (isLogin ? 'Enter' : 'Create Account')}
            </button>
          </form>

          {/* Updated Social Access Section */}
          <div className="mt-8">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
              <div className="relative flex justify-center text-[8px] uppercase font-bold tracking-[0.3em] text-slate-600">
                <span className="bg-[#161f35] px-4 rounded-full">Secure Social Access</span>
              </div>
            </div>

            <button
              onClick={handleGithubLogin}
              className="w-full flex items-center justify-center gap-3 bg-white py-4 rounded-2xl text-black font-black uppercase text-[11px] tracking-widest hover:bg-slate-200 transition-all shadow-lg active:scale-95"
            >
              <Github className="w-4 h-4" />
              Continue with GitHub
            </button>
          </div>
          
          <p className="text-center mt-10">
            <span className="text-slate-600 font-bold text-[10px] uppercase tracking-widest">
              {isLogin ? 'New Member?' : 'Already Registered?'}
            </span>
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-3 text-white font-black italic uppercase text-[11px] tracking-widest hover:text-purple-500 transition-colors border-b border-purple-500/50"
            >
              {isLogin ? 'Join' : 'Log In'}
            </button>
          </p>
        </div>   
      </div>  
    </div>
  );
};

export default Auth;