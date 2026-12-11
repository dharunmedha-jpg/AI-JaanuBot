const SUGGESTIONS = [
  {
    title: 'Introduce yourself',
    text: 'Who are you, and who developed you?',
  },
  {
    title: 'Ask in Tamil or Malayalam',
    text: 'Write a short poem in Tamil about a rainy evening.',
  },
  {
    title: 'BTS recommendations',
    text: 'Suggest a BTS song for a calm night.',
  },
  {
    title: 'Everyday help',
    text: 'Help me plan a productive study session.',
  },
];

interface WelcomeScreenProps {
  onSuggestion: (text: string) => void;
}

export default function WelcomeScreen({ onSuggestion }: WelcomeScreenProps) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 py-16 animate-fade-up">
      <div className="animate-float-slow select-none text-6xl drop-shadow-[0_0_35px_rgba(50,150,255,0.35)]" role="img" aria-label="blue heart">
        💙
      </div>
      <h2 className="mt-6 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        Welcome to JaanuBot
      </h2>
      <p className="mt-3 max-w-md text-center text-sm leading-relaxed text-text-muted sm:text-base">
        Your intelligent multilingual AI assistant. Ask anything in Tamil, English, Tanglish or Malayalam.
      </p>

      <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.title}
            onClick={() => onSuggestion(s.text)}
            className="group rounded-xl border border-white/5 bg-surface/70 px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface hover:shadow-lg hover:shadow-accent/10 active:scale-[0.98]"
          >
            <p className="text-sm font-semibold text-accent-soft">{s.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-text-muted">{s.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
