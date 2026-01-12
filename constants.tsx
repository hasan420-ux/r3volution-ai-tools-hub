
import React from 'react';
import { 
  Layout, 
  Brain, 
  Cpu, 
  MessageSquare, 
  Code, 
  Sparkles, 
  User, 
  Globe, 
  Linkedin, 
  Twitter, 
  Mail, 
  Facebook, 
  Instagram, 
  Youtube, 
  MessageCircle, 
  Music2, 
  MapPin, 
  Cloud, 
  Pin
} from 'lucide-react';
import { Project, Skill, AIModel } from './types';

export const AI_MODELS: { id: AIModel; name: string; color: string; icon: React.ReactNode; theme: string }[] = [
  { id: 'gpt4', name: 'ChatGPT', color: 'from-emerald-500 to-green-400', theme: 'emerald', icon: <Brain className="w-5 h-5" /> },
  { id: 'gemini', name: 'Gemini', color: 'from-blue-500 to-cyan-400', theme: 'blue', icon: <Sparkles className="w-5 h-5" /> },
  { id: 'claude', name: 'Claude AI', color: 'from-orange-500 to-amber-400', theme: 'amber', icon: <Cpu className="w-5 h-5" /> },
  { id: 'perplexity', name: 'Perplexity', color: 'from-indigo-500 to-blue-400', theme: 'indigo', icon: <Globe className="w-5 h-5" /> },
];

export const AGENCY_INFO = {
  name: 'R3volution AD Services',
  owner: 'Frankie Washington',
  website: 'www.r3volutionadservices.com',
  email: 'contact@r3volutionadservices.com',
  phone: '+1 832.792.1230',
  calendly: 'https://calendly.com/r3volutionadservices-scw/r3volution-ad-services-inc'
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Ad Strategy Engine',
    description: 'Proprietary AI-driven media buying strategy for local and enterprise clients.',
    tags: ['AdTech', 'AI', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    link: '#',
  },
  {
    id: '2',
    title: 'Visual Campaigner',
    description: 'High-conversion visual content generation platform for multi-channel marketing.',
    tags: ['Design', 'Automation', 'Marketing'],
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    link: '#',
  }
];

export const SKILLS: Skill[] = [
  { name: 'Digital Media Marketing', icon: '📈', level: 98 },
  { name: 'AI Integration', icon: '🤖', level: 92 },
  { name: 'Lead Generation', icon: '🎯', level: 95 },
  { name: 'Brand Authority', icon: '👑', level: 90 },
];

export const NAV_LINKS = [
  { label: 'Home', path: '#home', icon: <Layout className="w-4 h-4" /> },
  { label: 'AI Hub', path: '#hub', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Services', path: '#portfolio', icon: <Code className="w-4 h-4" /> },
];

export const SOCIALS = [
  { icon: <Facebook className="w-5 h-5" />, url: 'https://www.facebook.com/r3volutionadservice', label: 'Facebook' },
  { icon: <Instagram className="w-5 h-5" />, url: 'https://www.instagram.com/r3volutionadservice/', label: 'Instagram' },
  { icon: <Twitter className="w-5 h-5" />, url: 'https://x.com/RevolutionADSer', label: 'Twitter' },
  { icon: <Youtube className="w-5 h-5" />, url: 'https://www.youtube.com/channel/UC6yg4DOef1dzuvp8_GzIl5Q', label: 'YouTube' },
  { icon: <MessageCircle className="w-5 h-5" />, url: 'https://www.threads.net/@r3volutionadservice', label: 'Threads' },
  { icon: <Pin className="w-5 h-5" />, url: 'https://www.pinterest.com/RevolutionAdservices/', label: 'Pinterest' },
  { icon: <Music2 className="w-5 h-5" />, url: 'https://www.tiktok.com/@r3volutionadservices', label: 'TikTok' },
  { icon: <MapPin className="w-5 h-5" />, url: 'https://www.google.com/search?q=R3volution+AD+Services&stick=H4sIAAAAAAAA_-NgU1I1qEg0M7IwTDRNNbVMNUwzt0izMqhIS0oyNLJMNE22TEo1MklNXcQqFmRclp9TWpKZn6fg6KIQnFpUlpmcWgwA0DdMk0IAAAA&hl=en&mat=CUL6iqE2oyX6ElcBeenfiNuafL_9akpDEfOKa1WjQxnOY7IkJgdWyRjaOzPj8eR-44sa', label: 'Google' },
  { icon: <Cloud className="w-5 h-5" />, url: 'https://bsky.app/profile/r3volutionad.bsky.social', label: 'Bluesky' },
  { icon: <Mail className="w-5 h-5" />, url: `mailto:${AGENCY_INFO.email}`, label: 'Email' },
];
