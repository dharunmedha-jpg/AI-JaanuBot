interface SidebarProps {
  sessions: { id: string; title: string }[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  language: string;
  onLanguageChange: (l: string) => void;
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({
  sessions,
  activeId,
  onSelect,
  onNewChat,
  language,
  onLanguageChange,
  open,
  onClose,
}: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 flex h-full w-[270px] shrink-0 flex-col bg-sidebar border-r border-white/5 transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 pt-6 pb-6">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl leading-none select-none" role="img" aria-label="blue heart">
              💙
            </span>
            <span className="text-xl font-bold tracking-tight text-text-primary">
              JaanuBot
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-text-muted hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* New chat */}
        <div className="px-4">
          <button
            onClick={onNewChat}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-hover hover:shadow-accent/40 active:scale-[0.98]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Chat
          </button>
        </div>

        {/* History */}
        <p className="px-5 pb-3 pt-7 text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
          Chat History
        </p>
        <div className="jb-scroll flex-1 overflow-y-auto px-3 pb-4">
          {sessions.length === 0 ? (
            <p className="px-2 py-4 text-xs leading-relaxed text-text-muted/70">
              No conversations yet. Start a new chat to see it appear here.
            </p>
          ) : (
            <ul className="space-y-1">
              {sessions.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => {
                      onSelect(s.id);
                      onClose();
                    }}
                    className={`w-full truncate rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                      s.id === activeId
                        ? 'bg-select text-white'
                        : 'text-text-primary/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-white/5 px-5 py-4">
          <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="mt-2 w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-surface px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-accent/60"
          >
            <option value="English">English</option>
            <option value="Tamil">Tamil</option>
            <option value="Malayalam">Malayalam</option>
          </select>
          <p className="mt-4 text-[11px] leading-relaxed text-text-muted/60">
            Built by Dharunkumar G.
            <br />
            Powered by Google&rsquo;s Gemini API.
          </p>
        </div>
      </aside>
    </>
  );
}
