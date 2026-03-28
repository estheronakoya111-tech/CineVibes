import React from'react';
import { Instagram, Mail, Film, MessageCircle, Globe } from 'lucide-react';

const Footer = () => {
  return (
   <footer className='
   w-full bg-transparent border-t border-white/5 pt-24 pb-12 
   '>
    <div className='
    max-w-[1400px] mx-auto px-8
    '>
        <div
        className='grid grid-cols-1 md-grid-cols-4 gap-16 mb-20'
        >
       
        <div className='col-span-1 md:col-span-2'>
            <div 
            className='flex items-center gap-2 mb-6'
            >
                <Film className='text-purple-600 w-8 h-8'/>
                        
          <h2
          className='text-4xl text-white font-black italic uppercase tracking-tighter'
          >
                CINEVIBES <span className='text-purple-600'>.</span>
                </h2>
            </div>
            <p className='text-slate-500 max-w-sm leading-relaxed text-sm font-medium'>
                Experience the pulse of cinema. From the heart of Nollywood to global blocksters we bring directly to your screen.
            </p>
        </div>
         
         <div>
            
            <h4 className="text-white font-black italic uppercase tracking-widest text-[10px] mb-8">Platform</h4>
            <ul className="flex flex-col gap-4 text-slate-500 text-sm font-bold uppercase tracking-wider">
              <li className="hover:text-purple-400 cursor-pointer transition-all duration-300">Browse</li>
              <li className="hover:text-purple-400 cursor-pointer transition-all duration-300">Trending</li>
              <li className="hover:text-purple-400 cursor-pointer transition-all duration-300">My Library</li>
            </ul>
          </div>

          <div>
            <h4 className='
            text-white font-black italic uppercase tracking-widest text-[10px] mb-8
            '>Get In Touch</h4>

            <div className='
            flex gap-6 text-slate-500
            '>
               <a 
    href="https://instagram.com/essiextar" 
    target="_blank" 
    rel="noopener noreferrer"
    className="hover:text-white transition-colors duration-300"
  >
    <Instagram size={24} />
  </a>

 
  <a 
    href="https://wa.me/2349072334109" 
    target="_blank" 
    rel="noopener noreferrer"
    className="hover:text-white transition-colors duration-300"
  >
    <MessageCircle size={24} />
  </a>

  
  <a 
    href="mailto:estheronakoya111@gmail.com" 
    className="hover:text-white transition-colors duration-300"
  >
    <Mail size={24} />
  </a>
            </div>
          </div>
        </div>

       <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.4em]">
            © 2026 CINEVIBES • ALL RIGHTS RESERVED
          </p>

          <div className="flex items-center gap-2 text-slate-600">
             <Globe size={12} />
             <span className="text-[10px] font-black uppercase tracking-widest">Nigeria / International</span>
          </div>
       </div>

    </div>
   </footer>
  )
}

export default Footer