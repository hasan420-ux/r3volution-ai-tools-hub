
export type AIModel = 'gemini' | 'gpt4' | 'claude' | 'perplexity';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  type: 'text' | 'image' | 'file';
  imageUrl?: string;
  timestamp: Date;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
}
