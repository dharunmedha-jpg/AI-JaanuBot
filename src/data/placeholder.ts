import type { ChatMessage, ChatSession, Language } from '@/types';

export const BOT_NAME = 'JaanuBot';
export const DEVELOPER_NAME = 'Dharunkumar G.';
export const TAGLINE = 'Your intelligent multilingual AI assistant.';

export const NOW = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export const uid = () => Math.random().toString(36).slice(2, 10);

export const PLACEHOLDER_CONVERSATION: ChatMessage[] = [
  {
    id: uid(),
    role: 'user',
    text: 'Hi JaanuBot! Can you introduce yourself?',
    time: '10:24 AM',
  },
  {
    id: uid(),
    role: 'model',
    text: 'I am JaanuBot, your AI assistant — powered by Google\u2019s Gemini API and developed by Dharunkumar G. I understand Tamil, English, Tanglish and Malayalam. What would you like to talk about today?',
    time: '10:24 AM',
  },
  {
    id: uid(),
    role: 'user',
    text: 'Wow! You like BTS too? Who is your favourite?',
    time: '10:25 AM',
  },
  {
    id: uid(),
    role: 'model',
    text: 'BTS is my favourite drama-verse of music and stories \u2014 every album feels like a new episode! I could talk about their songs all day. Want a song suggestion for your mood?',
    time: '10:25 AM',
  },
  {
    id: uid(),
    role: 'user',
    text: 'Yes please, something calm for tonight.',
    time: '10:26 AM',
  },
  {
    id: uid(),
    role: 'model',
    text: 'For a calm night, try "Euphoria" or "Magic Shop" \u2014 both feel like a warm blanket. Play them softly and let the night settle in. \u2661',
    time: '10:26 AM',
  },
];

export const createEmptySession = (): ChatSession => ({
  id: uid(),
  title: 'New Chat',
  messages: [],
});

export const createPlaceholderSession = (): ChatSession => ({
  id: uid(),
  title: 'BTS songs & tonight\u2019s mood',
  messages: PLACEHOLDER_CONVERSATION,
});

export const SEED_HISTORY_TITLES = [
  'BTS songs & tonight\u2019s mood',
  'Tamil \u0baa\u0baf\u0bbf\u0bb1\u0bcd\u0b9a\u0bbf \u0bae\u0bca\u0bb4\u0bbf\u0baa\u0bc6\u0baf\u0bb0\u0bcd\u0baa\u0bcd\u0baa\u0bc1',
  'Malayalam story ideas',
  'Homework helper \u2014 science',
  'Trip plan: Chennai weekend',
];

export const isPlaceholderReply = (lang: Language) =>
  lang === 'Tamil'
    ? '\u0b87\u0ba4\u0bc1 \u0b92\u0bb0\u0bc1 \u0bae\u0bbe\u0ba4\u0bbf\u0bb0\u0bbf \u0baa\u0ba4\u0bbf\u0bb2\u0bbf\u0ba4\u0bbe\u0ba9\u0bcd. \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd Python \u0baa\u0bbf\u0bb0\u0bc6\u0b95\u0bcd\u0b95\u0bc6\u0ba3\u0bcd\u0b9f\u0bcd \u0b87\u0ba3\u0bc8\u0b95\u0bcd\u0b95\u0baa\u0bcd\u0baa\u0b9f\u0bc1\u0bae\u0bcd \u0baa\u0bcb\u0ba4\u0bc1 \u0b89\u0ba3\u0bcd\u0bae\u0bc8\u0baf\u0bbe\u0ba9 \u0baa\u0ba4\u0bbf\u0bb2\u0bcd\u0b95\u0bb3\u0bcd \u0bb5\u0bb0\u0bc1\u0bae\u0bcd.'
    : lang === 'Malayalam'
      ? '\u0d07\u0d24\u0dca \u0d12\u0d30\u0bc1 \u0d2e\u0d3e\u0d24\u0d2e\u0d3f\u0d32\u0d4d\u200d \u0d2e\u0d3e\u0d31\u0d41\u0d2a\u0d3e\u0d1f\u0d3e\u0d23\u0d4d. \u0d28\u0d3f\u0d19\u0d4d\u0d19\u0d33\u0d41\u0d1f\u0d46 Python \u0d2a\u0d4d\u0d30\u0d15\u0d4d\u0d15\u0d1f\u0d4d \u0d15\u0d23\u0d15\u0d4d\u0d1f\u0d4d \u0d1a\u0d46\u0d2f\u0d4d\u0d2f\u0d41\u0d2e\u0d4d\u0d2a\u0d4b\u0d33\u0d4d \u0d35\u0d46\u0d33\u0d3f\u0d2f\u0d41\u0d02 \u0d09\u0d24\u0d4d\u0d24\u0d30\u0d19\u0d4d\u0d19\u0d7e \u0d35\u0d30\u0d41\u0d02.'
      : 'This is a sample reply from JaanuBot. Real answers will flow from your existing Python backend once it is connected \u2014 the frontend is fully ready for it.';
