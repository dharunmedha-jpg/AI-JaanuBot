export type Role = 'user' | 'model';

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  time: string;
  imageUrl?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
}

export type Language = 'Tamil' | 'English' | 'Malayalam';
export const LANGUAGES: Language[] = ['Tamil', 'English', 'Malayalam'];
