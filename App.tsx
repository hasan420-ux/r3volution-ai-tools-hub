
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, AGENCY_INFO, AI_MODELS } from './constants';
import { AIModel } from './types';
import ParticleBackground from './components/ParticleBackground';
import ChatInterface from './components/ChatInterface';
import BentoGrid from './components/BentoGrid';
import { Sparkles, ArrowRight, Calendar, Phone, Mail, ChevronRight, Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentModel, setCurrentModel] = useState<AIModel>('gemini');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#05010d] text-white selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      <ParticleBackground />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'py-3 bg-[#05010d]/95 backdrop-blur-2xl border-b border-purple-500/20 shadow-2xl' : 'py-5 md:py-8'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 md:gap-3"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 p-[2px]">
              <div className="w-full h-full bg-[#05010d] rounded-[10px] flex items-center justify-center font-black text-sm md:text-xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">R3</div>
            </div>
            <div className="flex flex-col">
                <span className="font-black text-sm md:text-lg tracking-tighter leading-none text-white">R3VOLUTION</span>
                <span className="text-[8px] md:text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase leading-none">AD Services</span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2 glass-dark p-1 rounded-full border border-purple-500/10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  setActiveTab(link.path.replace('#', ''));
                  document.querySelector(link.path)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === link.path.replace('#', '') 
                    ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
             <motion.a 
              href={AGENCY_INFO.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-purple-500/10"
            >
              <Calendar className="w-3.5 h-3.5" /> Book Call
            </motion.a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-slate-300">
               {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] bg-[#05010d]/98 backdrop-blur-3xl lg:hidden flex flex-col items-center justify-center p-6"
          >
            <div className="flex flex-col gap-8 text-center">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.path}
                  onClick={() => {
                    setActiveTab(link.path.replace('#', ''));
                    setMobileMenuOpen(false);
                    document.querySelector(link.path)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-2xl font-black uppercase tracking-widest hover:text-purple-400 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <a 
                href={AGENCY_INFO.calendly} 
                className="mt-4 bg-white text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Audit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative pt-24 md:pt-32 pb-24 md:pb-48">
        {/* Hero Section */}
        <section id="home" className="max-w-7xl mx-auto px-4 md:px-6 mb-24 md:mb-40">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-purple-950/30 px-4 md:px-5 py-1.5 md:py-2 rounded-full text-purple-400 text-[8px] md:text-[10px] font-black tracking-[0.2em] md:tracking-[0.3em] uppercase mb-6 md:mb-10 border border-purple-500/30"
            >
              <Sparkles className="w-3 h-3" />
              Strategic Scaling Engine
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black mb-6 md:mb-8 tracking-tighter leading-[0.9] text-white uppercase italic"
            >
              R3VOLUTIONIZE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-white to-blue-500 text-glow">YOUR ADS.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-400 text-sm md:text-xl max-w-3xl mb-8 md:mb-12 leading-relaxed px-4"
            >
              Led by <span className="text-white font-black underline decoration-purple-600 underline-offset-4">{AGENCY_INFO.owner}</span>, we fuse elite AI models with hyper-aggressive marketing strategies.
            </motion.p>
            
            <motion.div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto px-4">
              <button 
                onClick={() => document.getElementById('hub')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-white text-black px-8 md:px-12 py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-xs md:text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl hover:scale-105 transition-all"
              >
                Access AI Hub <ArrowRight className="w-5 h-5" />
              </button>
              <a 
                href={AGENCY_INFO.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto glass border-white/10 px-8 md:px-12 py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-xs md:text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/5 transition-all"
              >
                Book Free Audit
              </a>
            </motion.div>
          </div>
        </section>

        {/* AI Hub Section */}
        <section id="hub" className="max-w-7xl mx-auto px-4 md:px-6 mb-24 md:mb-40 h-[70vh] md:h-[80vh]">
          <div className="flex flex-col h-full gap-4 md:gap-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 border-l-2 md:border-l-4 border-purple-600 pl-4 md:pl-6">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic leading-none">The Neural Link</h2>
                <p className="text-slate-500 font-bold uppercase text-[8px] md:text-[10px] tracking-widest mt-1">Direct access to elite advertising logic.</p>
              </div>
              
              {/* EXPLICIT MODEL SELECTOR BUTTONS */}
              <div className="flex flex-wrap justify-center gap-2 p-1.5 glass rounded-2xl border-white/5">
                {AI_MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setCurrentModel(m.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                      currentModel === m.id 
                        ? 'bg-white text-black scale-105' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className={currentModel === m.id ? 'text-black' : `text-${m.theme}-400`}>
                      {m.icon}
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest">{m.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-1 relative">
              <ChatInterface model={currentModel} />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="portfolio" className="relative">
          <div className="max-w-7xl mx-auto px-6 mb-8 md:mb-12">
             <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic leading-none mb-4">Agency Capabilities</h2>
             <div className="h-1 w-20 md:w-24 bg-gradient-to-r from-purple-600 to-blue-500" />
          </div>
          <BentoGrid />
        </section>
      </main>

      {/* Optimized Agency Footer */}
      <footer className="py-16 md:py-32 border-t border-white/5 bg-[#030108] relative z-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          <div className="md:col-span-2 space-y-6 md:space-y-8">
            <div className="flex flex-col">
                <span className="font-black text-3xl md:text-4xl tracking-tighter text-white">R3VOLUTION</span>
                <span className="text-xs md:text-sm font-bold tracking-[0.4em] text-purple-500 uppercase">AD Services Inc.</span>
            </div>
            <p className="text-slate-400 text-sm md:text-lg max-w-md font-medium leading-relaxed">
              Join <span className="text-white">{AGENCY_INFO.owner}</span> and the team to dominate your market. Precision AI. Unrivaled ROI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-slate-300 font-bold">
                <a href={`tel:${AGENCY_INFO.phone}`} className="flex items-center gap-4 hover:text-cyan-400 transition-all">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-cyan-400 border border-white/10"><Phone className="w-4 h-4" /></div>
                    <span className="text-xs tracking-widest">{AGENCY_INFO.phone}</span>
                </a>
                <a href={`mailto:${AGENCY_INFO.email}`} className="flex items-center gap-4 hover:text-purple-400 transition-all">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-purple-400 border border-white/10"><Mail className="w-4 h-4" /></div>
                    <span className="text-xs tracking-widest uppercase">{AGENCY_INFO.email}</span>
                </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-8">
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-6 text-slate-600">Site Map</h4>
              <ul className="space-y-4 font-bold text-slate-500 uppercase text-[9px] tracking-widest">
                {NAV_LINKS.map(l => (
                  <li key={l.path}><a href={l.path} className="hover:text-white transition-colors">{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-6 text-slate-600">Legal</h4>
              <ul className="space-y-4 font-bold text-slate-500 uppercase text-[9px] tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-600">Converge</h4>
            <p className="text-slate-500 font-bold uppercase text-[9px] tracking-widest leading-loose">
                Frankie Washington<br />
                Strategy Lead<br />
                {AGENCY_INFO.website}
            </p>
            <a href={AGENCY_INFO.calendly} className="inline-flex items-center gap-2 text-cyan-400 font-black text-[10px] uppercase tracking-[0.3em] group">
                Scale Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-white/5 flex flex-col items-center justify-between text-slate-700 text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] text-center md:text-left gap-4 md:flex-row">
          <p>© R3VOLUTION AD SERVICES INC. HOUSTON HQ.</p>
          <div className="flex items-center gap-6">
             <span>ALL ENGINES NOMINAL</span>
             <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
