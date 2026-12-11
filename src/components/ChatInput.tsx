import { useRef, useState } from 'react';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue('');
    if (areaRef.current) areaRef.current.style.height = 'auto';
  };

  return (
    <div className="shrink-0 px-4 pb-5 pt-2 sm:px-8">
      <div className="mx-auto flex max-w-3xl items-end gap-3">
        <div className="flex flex-1 items-end rounded-2xl border border-white/10 bg-surface transition-colors duration-200 focus-within:border-accent/60">
          <textarea
            ref={areaRef}
            value={value}
            rows={1}
            placeholder={disabled ? 'JaanuBot is thinking…' : 'Message JaanuBot…'}
            disabled={disabled}
            onChange={(e) => {
              setValue(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            className="jb-scroll max-h-40 flex-1 resize-none bg-transparent px-5 py-3.5 text-[15px] text-text-primary placeholder:text-text-muted/60 outline-none disabled:opacity-60"
          />
        </div>
        <button
          onClick={submit}
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="mb-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-hover hover:shadow-accent/40 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          {disabled ? (
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/90 animate-pulse-dot" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/90 animate-pulse-dot [animation-delay:0.2s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/90 animate-pulse-dot [animation-delay:0.4s]" />
            </span>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 14-7-7 14-2-7-5-2Z" />
            </svg>
          )}
        </button>
      </div>
      <p className="mx-auto mt-3 max-w-3xl text-center text-[11px] text-text-muted/60">
        {disabled
          ? 'JaanuBot is thinking…'
          : 'JaanuBot is powered by your Gemini API backend. Use /image followed by a description to generate an image.'}
      </p>
    </div>
  );
}
