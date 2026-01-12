
import React from 'react';
import { motion } from 'framer-motion';
import { AI_MODELS } from '../constants';
import { AIModel } from '../types';

interface FloatingDockProps {
  currentModel: AIModel;
  onModelChange: (model: AIModel) => void;
}

const FloatingDock: React.FC<FloatingDockProps> = ({ currentModel, onModelChange }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] lg:hidden">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-dark px-4 py-3 rounded-2xl flex items-center gap-4 shadow-2xl border border-purple-500/20"
      >
        {AI_MODELS.map((model) => (
          <button
            key={model.id}
            onClick={() => onModelChange(model.id)}
            className={`relative p-2.5 rounded-xl transition-all duration-300 ${
              currentModel === model.id 
                ? 'bg-white text-black' 
                : 'text-slate-500 hover:text-white bg-white/5'
            }`}
          >
            {model.icon}
          </button>
        ))}
      </motion.div>
    </div>
  );
};

export default FloatingDock;
