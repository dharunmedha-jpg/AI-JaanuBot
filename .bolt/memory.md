# Project memory

## Product intent & audience

- **JaanuBot**: a chat assistant web frontend being ported from an existing Python/Tkinter desktop app that uses the Gemini API.
- Web version is frontend-only: chat UI with placeholder/sample replies, clearly marked as samples until a real backend (e.g. Flask) is connected. No AI logic, Gemini API, backend, or database included.
- Assistant persona: "JaanuBot"; user-facing label "You". Blue heart 💙 used as the logo (per the desktop app's identity).
- Multilingual audience: language selector for Tamil, English, Malayalam; placeholder replies adapt to the selected language.
- Sender developed the desktop app themselves; web app is a companion/replacement UI.

## Brand personality & voice

- Assistant persona is friendly/personal ("JaanuBot"); welcome copy includes playful starter prompts (e.g. BTS song suggestions, "who developed JaanuBot").
- Web copy mirrors desktop app labels: "New Chat", "Chat History", "Welcome to JaanuBot".

## Visual design & UX direction

- Premium dark theme lifted from the desktop Tkinter app: deep navy chat background, violet (`PURPLE`) primary accents with a lighter hover variant, dark sidebar, grey secondary text, white text on dark inputs.
- Palette roles: navy `CHAT_BG`, dark `SIDEBAR`/`INPUT_BG`, violet primary + violet hover, violet-highlight selection (`#483477`-style) in history list.
- Layout: left sidebar (New Chat button, "CHAT HISTORY" list) + main chat area; input bar (multi-line input + send button) at bottom with a small status label ("Ready" / "thinking...") — mirrors the desktop structure.
- Message bubbles: violet for user, dark for JaanuBot, with sender labels and timestamps.
- History behavior ported from desktop: new chats titled from the first message (first ~30 chars); sample sessions pre-seeded; loading a session replays its messages; empty sessions show the welcome screen.
- Welcome screen: glowing blue heart + "Welcome to JaanuBot" + four clickable starter prompts.
- Send flow UX: disabled send button + violet "thinking" indicator while awaiting reply; input cleared and refocused after send; status text reflects state.
- Responsive: sidebar slides in over chat on mobile.
- Segoe UI typography in desktop app; web UI matches the same look/feel.

## Decisions, constraints & rationale

- Frontend stack: Vite + React (JSX/TSX, Tailwind, lucide-react, `@/` alias) per `.bolt/prompt`.
- Single hook point: the send button handler is where the real backend (Flask) should later be connected; placeholder reply logic isolated there.
- Implementation structure: types + placeholder data + shared context, then reusable components — `Sidebar`, `TopBar`, `WelcomeScreen`, `MessageBubble`, `ChatInput` — plus an `App` shell with seeded history sessions (rewritten cleanly after an initial convoluted attempt).
- Fixed a unicode escape that would render literally in JSX; removed an unused export from types. Build and type check pass.
- Python source left untouched; no packages beyond the default stack installed.
- Flagged to user: their Python file references `gemini-3.5-flash-lite` and `client.interactions.create`, which aren't real Gemini API identifiers — desktop backend needs separate review before wiring up.

## Open questions & assumptions

- Which backend the web app will eventually call (Flask assumed) and its API shape — send handler is stubbed for this.
- Whether chat history should persist (desktop keeps in-memory sessions only; web pre-seeds samples, no persistence yet).
- Gemini API key handling and secure storage for the future backend connection — unspecified; no secrets should ever live in frontend code or memory.
- Exact system-instruction rules from the desktop app (persona, language instructions) not yet ported; placeholder replies only approximate them.
- Image-generation feature exists in the desktop app but is not represented in the web UI yet.