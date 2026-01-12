
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, SKILLS, SOCIALS, AGENCY_INFO } from '../constants';
import { ExternalLink, User, Zap } from 'lucide-react';

const BentoGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12">
      {/* About Section */}
      <motion.div 
        whileHover={{ y: -3 }}
        className="md:col-span-2 md:row-span-2 glass rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
            <User className="text-purple-400 w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tighter uppercase italic leading-none">The <span className="text-purple-400">Revolution</span></h3>
          <p className="text-slate-400 leading-relaxed text-sm md:text-lg font-medium">
            R3volution AD Services is not just an agency. We are a scaling engine. Led by Frankie Washington, we fuse aggressive marketing tactics with the world's most advanced AI models.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 md:gap-3 mt-8 relative z-10">
          {SOCIALS.map((social, i) => (
            <motion.a 
              key={i}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-9 h-9 md:w-10 md:h-10 rounded-xl glass flex items-center justify-center text-slate-500 hover:text-white transition-all border border-white/5 hover:border-purple-500/40"
              title={social.label}
            >
              <div className="w-4 h-4 md:w-5 md:h-5">{social.icon}</div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div 
        whileHover={{ y: -3 }}
        className="lg:col-span-1 glass rounded-3xl p-6 overflow-hidden relative"
      >
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2 italic">
          <Zap className="w-3.5 h-3.5 text-cyan-400" /> Core Metrics
        </h4>
        <div className="space-y-4 md:space-y-5">
          {SKILLS.map((skill, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                <span className="text-slate-400">{skill.icon} {skill.name}</span>
                <span className="text-cyan-400">{skill.level}%</span>
              </div>
              <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-purple-600 to-cyan-500"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Case Study */}
      <motion.div 
        whileHover={{ y: -3 }}
        className="lg:col-span-1 glass rounded-3xl p-6 group cursor-pointer border-white/5"
      >
        <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
          <img src={PROJECTS[0].image} alt="project" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
          <div className="absolute inset-0 bg-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <ExternalLink className="w-6 h-6 text-white" />
          </div>
        </div>
        <h4 className="font-black text-slate-100 uppercase tracking-tighter italic text-sm">{PROJECTS[0].title}</h4>
        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold line-clamp-2">{PROJECTS[0].description}</p>
      </motion.div>

      {/* Audit CTA */}
      <motion.div 
        whileHover={{ y: -3 }}
        className="md:col-span-2 glass rounded-3xl p-6 md:p-8 bg-gradient-to-br from-purple-900/10 to-cyan-900/10 border-purple-500/20"
      >
        <div className="flex flex-col h-full justify-center items-center text-center space-y-4 md:space-y-6">
          <h4 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none">Scale or Fail.</h4>
          <p className="text-slate-400 text-xs md:text-sm max-w-xs font-medium uppercase tracking-widest leading-relaxed">Secure your free strategic audit and witness the revolution.</p>
          <a 
            href={AGENCY_INFO.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-white text-black px-10 md:px-12 py-3 md:py-4 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl"
          >
            Initiate Scaling
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default BentoGrid;
