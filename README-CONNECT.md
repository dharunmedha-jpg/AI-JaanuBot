# JaanuBot connected project

This ZIP contains your Bolt React frontend plus a separate Flask backend. Your original `chatbot1.py` desktop app is not modified.

## 1. Install backend dependencies (Python 3.10)

```powershell
cd path\to\project
py -3.10 -m venv .venv
.venv\Scripts\Activate.ps1
py -3.10 -m pip install -r requirements-backend.txt
```

## 2. Add your Gemini API key

Copy `.env.example` to `.env`, then put your newly created Gemini API key in `.env`. Do not share or commit `.env`. If an API key was previously pasted into a chat or source file, revoke it and use a new key.

## 3. Start Flask

```powershell
py -3.10 app.py
```

Flask runs at `http://127.0.0.1:5000`. Test `http://127.0.0.1:5000/api/health`.

## 4. Start the website

Open a second PowerShell window in this project folder:

```powershell
npm install
npm run dev
```

The Vite dev server proxies `/api` and `/generated_images` to Flask. Open the local URL printed by Vite.

## 5. API key and deployment

Keep the Gemini key only in the Flask backend `.env` (or your hosting provider's server-side environment secrets). Never put it in React/Vite variables. For a public deployment, host the Flask backend on a Python-capable server and set the frontend API base URL / CORS origin to that backend's HTTPS URL. A local `127.0.0.1` backend is only reachable from your own computer.

## Image generation

Type `/image a watercolor illustration of a blue butterfly in a garden` or `generate an image of a futuristic city at sunset`. The backend uses your existing image model ID and the Gemini Interactions API. Actual generation depends on the API key's model access and quota.

## Notes

- The frontend's sample messages and fake placeholder replies are removed.
- Chat history is held in the browser UI and per-session backend memory; restarting Flask clears the backend conversation memory.
- `chatbot1.py` remains available as your original desktop app.
