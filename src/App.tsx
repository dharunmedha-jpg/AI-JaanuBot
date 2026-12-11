
import { useEffect, useRef, useState } from 'react';

import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import WelcomeScreen from '@/components/WelcomeScreen';
import MessageBubble from '@/components/MessageBubble';
import ChatInput from '@/components/ChatInput';

import type {
  ChatSession,
  ChatMessage,
  Language,
} from '@/types';

import {
  NOW,
  uid,
  createEmptySession,
} from '@/data/placeholder';

// Direct connection to your deployed Flask backend.
const API_BASE = 'https://ai-jaanubot.onrender.com';

interface ChatApiResponse {
  reply?: string;
  sessionId?: string;
  imageUrl?: string;
  error?: string;
  message?: string;
}

export default function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('English');
  const [thinking, setThinking] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  const sessionIds = useRef<Record<string, string>>({});

  const activeSession =
    sessions.find((s) => s.id === activeId) ?? null;

  const messages = activeSession?.messages ?? [];
  const isEmptyChat = messages.length === 0;

  // Automatically scroll to the latest message.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [messages.length, thinking]);

  // Create a new chat.
  const handleNewChat = () => {
    const session = createEmptySession();

    setSessions((prev) => [session, ...prev]);
    setActiveId(session.id);
    setSidebarOpen(false);
  };

  // Add a message to the selected chat.
  const appendMessage = (
    id: string,
    message: Omit<ChatMessage, 'id' | 'time'>
  ) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              title:
                s.title === 'New Chat' && message.role === 'user'
                  ? message.text.slice(0, 30)
                  : s.title,
              messages: [
                ...s.messages,
                {
                  ...message,
                  id: uid(),
                  time: NOW(),
                },
              ],
            }
          : s
      )
    );
  };

  // Send a message to JaanuBot.
  const handleSend = async (text: string) => {
    let id = activeId;

    if (!id) {
      const session = createEmptySession();

      id = session.id;

      setSessions((prev) => [session, ...prev]);
      setActiveId(id);
    }

    const targetId = id;

    appendMessage(targetId, {
      role: 'user',
      text,
    });

    setThinking(true);

    try {
      const apiUrl = `${API_BASE}/api/chat`;

      console.log('JaanuBot API URL:', apiUrl);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          message: text,
          language,
          sessionId:
            sessionIds.current[targetId] || targetId,
        }),
      });

      // Read response as text first.
      const responseText = await response.text();

      console.log('JaanuBot HTTP status:', response.status);
      console.log('JaanuBot response:', responseText);

      // Convert the response into JSON.
      let data: ChatApiResponse;

      try {
        data = JSON.parse(responseText) as ChatApiResponse;
      } catch {
        throw new Error(
          `Backend returned a non-JSON response. HTTP ${response.status}. Response: ${responseText.slice(0, 200)}`
        );
      }

      // Handle unsuccessful HTTP responses.
      if (!response.ok) {
        throw new Error(
          data.error ||
          data.message ||
          `Request failed with status ${response.status}`
        );
      }

      // Save the backend session ID.
      if (typeof data.sessionId === 'string') {
        sessionIds.current[targetId] = data.sessionId;
      }

      // Process generated image URL.
      const imageUrl =
        typeof data.imageUrl === 'string'
          ? data.imageUrl.startsWith('http')
            ? data.imageUrl
            : `${API_BASE}${data.imageUrl.startsWith('/') ? '' : '/'}${data.imageUrl}`
          : undefined;

      // Display the chatbot response.
      appendMessage(targetId, {
        role: 'model',
        text:
          typeof data.reply === 'string'
            ? data.reply
            : 'No response received from JaanuBot.',
        ...(imageUrl ? { imageUrl } : {}),
      });

    } catch (error: unknown) {
      console.error('JaanuBot API Error:', error);

      appendMessage(targetId, {
        role: 'model',
        text:
          error instanceof Error
            ? error.message
            : 'Unable to connect to JaanuBot backend.',
      });

    } finally {
      setThinking(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-base">

      <Sidebar
        sessions={sessions.filter(
          (s) => s.messages.length > 0
        )}
        activeId={activeId}
        onSelect={setActiveId}
        onNewChat={handleNewChat}
        language={language}
        onLanguageChange={(value) =>
          setLanguage(value as Language)
        }
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col">

        <TopBar
          language={language}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="jb-scroll flex-1 overflow-y-auto">

          {isEmptyChat && !thinking ? (
            <WelcomeScreen
              onSuggestion={handleSend}
            />
          ) : (
            <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8 sm:px-6">

              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                />
              ))}

              {thinking && (
                <div className="flex justify-start animate-fade-in">

                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-white/5 bg-surface px-5 py-4">

                    <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />

                    <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot [animation-delay:0.2s]" />

                    <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot [animation-delay:0.4s]" />

                  </div>

                </div>
              )}

              <div ref={bottomRef} />

            </div>
          )}

        </div>

        <ChatInput
          onSend={handleSend}
          disabled={thinking}
        />

      </main>
    </div>
  );
}
