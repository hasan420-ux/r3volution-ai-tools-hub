
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Image as ImageIcon, Loader2, User, Bot, Sparkles, X, Brain, Cpu, Globe } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Message, AIModel } from '../types';
import { AI_MODELS } from '../constants';

interface ChatInterfaceProps {
  model: AIModel;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ model }) => {
  const modelInfo = AI_MODELS.find(m => m.id === model) || AI_MODELS[1];
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Welcome to R3volution AD Services. I am your ${modelInfo.name} assistant. How can I scale your brand today?`,
      type: 'text',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ file: File; preview: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    setMessages([{
      id: Date.now().toString(),
      role: 'assistant',
      content: `System uplink established via ${modelInfo.name}. Ready for input.`,
      type: 'text',
      timestamp: new Date()
    }]);
  }, [model]);

  const handleSend = async () => {
    if ((!input.trim() && !selectedFile) || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      type: selectedFile ? 'image' : 'text',
      imageUrl: selectedFile?.preview,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let response = '';
      if (selectedFile) {
        const base64 = selectedFile.preview.split(',')[1];
        response = await geminiService.analyzeImage(input || "Analyze this marketing asset.", base64, selectedFile.file.type);
      } else {
        const history = messages.slice(-5).map(m => ({
          role: m.role === 'user' ? 'user' as const : 'model' as const,
          parts: [{ text: m.content }]
        }));
        response = await geminiService.chat(input, history);
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        type: 'text',
        timestamp: new Date()
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Interface error. Connection unstable.",
        type: 'text',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
      setSelectedFile(null);
    }
  };

  const themeColor = model === 'gpt4' ? 'emerald' : model === 'claude' ? 'amber' : model === 'perplexity' ? 'indigo' : 'cyan';

  return (
    <div className={`flex flex-col h-full glass-dark rounded-2xl md:rounded-3xl overflow-hidden border border-${themeColor}-500/20 shadow-2xl relative`}>
      {/* Header */}
      <div className={`px-4 md:px-6 py-3 border-b border-${themeColor}-500/10 flex items-center justify-between bg-${themeColor}-500/5 backdrop-blur-md`}>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl bg-${themeColor}-500/20 flex items-center justify-center border border-${themeColor}-500/30`}>
             {model === 'gpt4' && <Brain className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />}
             {model === 'gemini' && <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />}
             {model === 'claude' && <Cpu className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />}
             {model === 'perplexity' && <Globe className="w-4 h-4 md:w-5 md:h-5 text-indigo-400" />}
          </div>
          <div>
            <h3 className="text-sm md:text-base font-bold text-slate-100">{modelInfo.name}</h3>
            <p className="text-[9px] text-slate-400 uppercase tracking-widest font-black">Connected</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full bg-${themeColor}-500 animate-pulse`} />
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">System Online</span>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 scroll-smooth bg-black/30">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex items-start gap-3 md:gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-purple-600' : `bg-${themeColor}-900/50 border border-${themeColor}-500/30`
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className={`w-4 h-4 text-${themeColor}-400`} />}
              </div>
              <div className={`max-w-[85%] md:max-w-[80%] space-y-1`}>
                <div className={`px-4 py-2.5 md:py-3 rounded-2xl ${
                  msg.role === 'user' ? 'bg-purple-600/10 border border-purple-500/20 text-right' : 'bg-white/5 border border-white/10'
                } backdrop-blur-sm`}>
                  <p className="text-xs md:text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                    {msg.content}
                  </p>
                  {msg.imageUrl && (
                    <img src={msg.imageUrl} className="mt-2 rounded-lg max-w-full border border-white/10" alt="content" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`flex items-center gap-2 text-${themeColor}-400 text-[10px] font-black uppercase tracking-tighter`}>
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Analyzing Market Data...</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area - Fixed height to avoid jumps */}
      <div className="p-3 md:p-4 border-t border-white/5 bg-black/60 backdrop-blur-xl">
        {selectedFile && (
          <div className="mb-2 relative inline-block">
            <img src={selectedFile.preview} alt="preview" className="w-12 h-12 rounded-lg border border-white/20 object-cover" />
            <button onClick={() => setSelectedFile(null)} className="absolute -top-1.5 -right-1.5 bg-red-500 rounded-full p-0.5"><X className="w-2.5 h-2.5" /></button>
          </div>
        )}
        <div className="relative flex items-center gap-2">
          <div className="flex-1 relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { handleSend(); } }}
              placeholder={`Scaling via ${modelInfo.name}...`}
              className={`w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-1 focus:ring-${themeColor}-500/50 transition-all text-xs md:text-sm text-white h-11 md:h-12`}
            />
            <button 
              onClick={() => fileInputRef.current?.click()} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={handleSend} 
            disabled={isLoading} 
            className={`bg-${themeColor}-600 hover:bg-${themeColor}-500 text-white w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-xl transition-all active:scale-95 disabled:opacity-50`}
          >
            <Send className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => setSelectedFile({ file, preview: reader.result as string });
              reader.readAsDataURL(file);
            }
          }} />
        </div>
        <div className="mt-2 flex items-center justify-center gap-4 text-[9px] text-slate-500 font-black uppercase tracking-[0.2em]">
          <span>© R3VOLUTION AI</span>
          <span className="w-1 h-1 bg-slate-700 rounded-full" />
          <span>V2.4.0</span>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
