import {
  Sparkles,
  Newspaper,
  Code,
  GraduationCap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ChatMessage {
  id: string;
  text: string;
}

export interface ChatTab {
  index:number;
  tabName: string;
  icon: LucideIcon;
  messages: ChatMessage[];
}

export const CHAT_TAB_MESSAGE: ChatTab[] = [
  {
    index:1,
    tabName: 'Create',
    icon: Sparkles,
    messages: [
      { id: 'create-1', text: 'How to create an AI assistant'},
      { id: 'create-2', text: 'Create a custom GPT for my business'},
      { id: 'create-3', text: 'Best tools to create AI art'},
      { id: 'create-4', text: 'How to create a chatbot from scratch'},
    ],
  },
  {
    index:2,
    tabName: 'Explore',
    icon: Newspaper,
    messages: [
      { id: 'explore-1', text: 'Latest AI trends in 2024' },
      { id: 'explore-2', text: 'Top trending machine learning papers'},
      { id: 'explore-3', text: 'What is new in LLM technology' },
      { id: 'explore-4', text: 'Explore popular AI use cases' },
    ],
  },
  {
    index:3,
    tabName: 'Code',
    icon: Code,
    messages: [
      { id: 'code-1', text: "Beginner's guide to TypeScript" },
      { id: 'code-2', text: 'How to build a React AI app' },
      { id: 'code-3', text: 'Best Python libraries for AI' },
      { id: 'code-4', text: 'Debugging Next.js API routes' },
    ],
  },
  {
    index:4,
    tabName: 'Learn',
    icon: GraduationCap,
    messages: [
      { id: 'learn-1', text: 'Why is AI so expensive' },
      { id: 'learn-2', text: 'Introduction to neural networks' },
      { id: 'learn-3', text: 'How do transformers work' },
      { id: 'learn-4', text: 'Machine learning basics for beginners' },
    ],
  },
];
