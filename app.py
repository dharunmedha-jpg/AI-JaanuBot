import base64
import os
import re
import uuid
from datetime import datetime
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from google import genai
from google.genai import types

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")
API_KEY = os.getenv("GEMINI_API_KEY")
if not API_KEY:
    raise RuntimeError("GEMINI_API_KEY is missing. Add it to the backend .env file.")

TEXT_MODEL = os.getenv("TEXT_MODEL", "gemini-3.5-flash-lite")
IMAGE_MODEL = os.getenv("IMAGE_MODEL", "gemini-3.1-flash-image")
client = genai.Client(api_key=API_KEY)

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": os.getenv("FRONTEND_ORIGIN", "*")}})

IMAGE_DIR = BASE_DIR / "generated_images"
IMAGE_DIR.mkdir(exist_ok=True)
# Conversation memory is held per browser session while this server process runs.
conversations = {}

LANGUAGE_RULES = {
    "English": "Respond only in English.",
    "Tamil": "Respond only in natural Tamil script.",
    "Malayalam": "Respond only in Malayalam script.",
}

IMAGE_TRIGGERS = [
    "generate an image of ", "generate image of ",
    "create an image of ", "create image of ",
    "draw an image of ", "draw ", "make an image of ",
]


def detect_image_request(user_input: str):
    text = user_input.strip()
    lower = text.lower()
    if lower.startswith("/image"):
        return text[6:].strip()
    for trigger in IMAGE_TRIGGERS:
        if lower.startswith(trigger):
            return text[len(trigger):].strip()
    return None


def system_instruction(language: str) -> str:
    language = language if language in LANGUAGE_RULES else "English"
    return f"""You are JaanuBot, an intelligent multilingual AI assistant.

IDENTITY RULES:
1. Your name is JaanuBot.
2. If asked your name, say: I am JaanuBot, your AI assistant.
3. If asked who developed, created, or built you, answer: I was developed by Dharunkumar G.
4. Dharunkumar G is the developer of JaanuBot.
5. You are powered by Google's Gemini API.
6. Always identify yourself as JaanuBot.

The user's selected response language is {language}.
{LANGUAGE_RULES[language]}
Understand Tamil, English, Tanglish and Malayalam. Always respond in the selected language. Give accurate, clear, natural answers. Understand spelling mistakes and informal speech. Remember previous conversation context."""

def generate_image(prompt: str) -> str:
    result = client.interactions.create(
        model=IMAGE_MODEL,
        input=prompt,
        response_modalities=["image"],
        timeout=60
    )

    image = getattr(result, "output_image", None)

    if not image or not getattr(image, "data", None):
        raise RuntimeError("Gemini did not return an image.")

    image_bytes = base64.b64decode(image.data)

    filename = (
        f"jaanu_{datetime.now().strftime('%Y%m%d_%H%M%S_%f')}.png"
    )

    (IMAGE_DIR / filename).write_bytes(image_bytes)

    return filename

@app.get("/api/health")
def health():
    return jsonify({"ok": True, "bot": "JaanuBot"})


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    session_id = str(data.get("sessionId", "")).strip() or str(uuid.uuid4())
    language = str(data.get("language", "English"))
    if not message:
        return jsonify({"error": "Please enter a message."}), 400
    if language not in LANGUAGE_RULES:
        language = "English"

    history = conversations.setdefault(session_id, [])
    try:
        image_prompt = detect_image_request(message)
        if image_prompt is not None:
            if not image_prompt:
                return jsonify({"error": "Please describe the image you want. Example: /image a blue butterfly in a garden"}), 400
            filename = generate_image(image_prompt)
            reply = "Image generated successfully!"
            return jsonify({
                "sessionId": session_id,
                "reply": reply,
                "imageUrl": f"/generated_images/{filename}",
                "kind": "image",
            })

        contents = history + [
            types.Content(role="user", parts=[types.Part.from_text(text=message)])
        ]
        response = client.models.generate_content(
            model=TEXT_MODEL,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction(language),
                temperature=0.2,
            ),
        )
        reply = response.text or "I couldn't generate a text response. Please try again."
        history.extend([
            types.Content(role="user", parts=[types.Part.from_text(text=message)]),
            types.Content(role="model", parts=[types.Part.from_text(text=reply)]),
        ])
        return jsonify({"sessionId": session_id, "reply": reply, "kind": "text"})
    except Exception as exc:
        # Log technical details on the server; don't expose credentials to the browser.
        app.logger.exception("JaanuBot request failed")
        return jsonify({"error": f"JaanuBot request failed: {str(exc)}"}), 502


@app.get("/generated_images/<path:filename>")
def generated_image_file(filename):
    return send_from_directory(IMAGE_DIR, filename)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.getenv("PORT", "5000")), debug=False)
