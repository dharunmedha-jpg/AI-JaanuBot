interface TopBarProps {
  language: string;
  onMenuClick: () => void;
}

export default function TopBar({ language, onMenuClick }: TopBarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/5 bg-base/80 px-5 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-text-muted transition-colors hover:bg-white/5 hover:text-white lg:hidden"
          aria-label="Open sidebar"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-lg select-none" role="img" aria-label="blue heart">
            💙
          </span>
          <h1 className="text-base font-bold text-text-primary sm:text-[15px]">
            JaanuBot
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 text-xs text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
        Language: {language}
      </div>
    </header>
  );
}
