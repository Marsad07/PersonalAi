# PersonalAi: Character AI Desktop Companion

A desktop AI companion built with **Electron** and **JavaScript**, backed by a **Python Flask** API that talks to **Claude**. The chatbot takes on a character's personality, remembers the conversation, and (eventually) speaks its replies and reacts with animations.

> ✅ **V2 complete:** AI replies in character, with conversation memory. **Next:** V3, the character system.

![PersonalAi demo](docs/demo.gif)

---

## Features

- **Desktop chat app** built with Electron (main + renderer processes)
- **AI replies from Claude**, sent through a Flask backend so the API key never ships inside the app
- **Characters defined in config files**: each character's personality lives in `backend/characters/*.json`, and `.env` picks which one to load
- **Conversation memory**: every message is stored as a `{ role, content }` object and the history is sent with each request, so the character remembers what you said
- **History cap**: only the last 20 messages are sent, to keep requests fast and cheap
- **Error handling on both sides**: Flask validates input and catches API errors (returning clean JSON with 400/500 status codes); the app shows a friendly message and keeps its memory clean when something fails
- **Safe message display**: messages are added with `textContent`, so typed HTML is shown as text, never run

## How It Works

```
Electron app (JS)  --fetch POST /chat-->  Flask (Python)  --messages + system prompt-->  Claude API
       ^                                        |
       └------------- JSON { reply } ----------┘
```

1. The user types a message; `renderer.js` shows it and stores it in `chatMemory` as `{ role: "user", content }`
2. `sendToBackend()` POSTs the whole history to Flask as JSON
3. Flask validates it, trims it to the last 20 messages, and calls Claude with the character's personality as the system prompt
4. Claude's reply comes back, is shown in the chat, and is stored as `{ role: "assistant", content }`

## Tech Stack

| Area | Tools |
|---|---|
| Desktop app | Electron, HTML, CSS, JavaScript (`fetch`, `async/await`, ES modules) |
| Backend | Python, Flask, flask-cors, python-dotenv |
| AI | Claude API (Anthropic Python SDK) |
| Version control | Git + GitHub (feature branches + pull requests) |

## Project Structure

```
PersonalAi/
├── main.js                  # Electron main process: app startup + window creation
├── renderer.js              # UI logic: input, displaying messages, calling the backend, error handling
├── memory.js                # Conversation memory: chatMemory array of {role, content} objects
├── index.html               # App layout
├── style.css                # Styling
├── package.json             # Node dependencies and scripts
└── backend/
    ├── app.py               # Flask API: /chat route, calls Claude
    ├── requirements.txt     # Python dependencies
    ├── .env.example         # Settings template (copy to .env)
    └── characters/
        └── max.json         # Example original character
```

## Getting Started

**Requirements:** [Node.js](https://nodejs.org/) (LTS), Python 3.12+, and an [Anthropic API key](https://platform.claude.com/).

**1. Clone and install the app**
```bash
git clone https://github.com/Marsad07/PersonalAi.git
cd PersonalAi
npm install
```

**2. Set up the backend**
```bash
python -m venv venv
venv\Scripts\activate          # macOS/Linux: source venv/bin/activate
pip install -r backend/requirements.txt
```
Copy `backend/.env.example` to `backend/.env` and add your API key:
```
ANTHROPIC_API_KEY=your-key-here
CLAUDE_MODEL=claude-sonnet-5-5
CHARACTER_FILE=max.json
```

**3. Run it** (two terminals)
```bash
python backend/app.py          # terminal 1: Flask on port 5000
npm start                      # terminal 2: the desktop app
```

## Adding a Character

Create a JSON file in `backend/characters/` and point `CHARACTER_FILE` in `.env` at it:
```json
{
  "name": "Max",
  "system_prompt": [
    "You are Max, a confident and quick-witted New York negotiator...",
    "RULES: Stay in character and keep replies brief."
  ]
}
```
Each string is a paragraph of the character's personality; they're joined into one system prompt.

## Roadmap

### V1: Core Chat Application ✅
- [x] Electron startup flow and `BrowserWindow` creation
- [x] User input handling and event listeners
- [x] Message display in the app window
- [x] Basic conversation memory

### V2: AI Integration ✅
- [x] Flask backend that calls the Claude API (keeps the API key off the client)
- [x] Send messages and display Claude's responses
- [x] Memory as `{ role, content }` objects, with the full history sent so the character remembers context
- [x] History capped at the last 20 messages
- [x] Error handling in both the app and the backend
- [x] Loading / "thinking" state while waiting for a reply

### V3: Character System 
- [x] Characters defined in config files (personality prompt, name)
- [ ] Character image above the chat area
- [ ] Switch between multiple original characters in the app
- [ ] Prompt caching for the character prompt

### V4: Voice Features
- [ ] Text-to-speech for character replies
- [ ] Voice input
- [ ] Hands-free conversations

### V5: Character Animations
- [ ] Idle and talking animations
- [ ] Expressions/reactions based on responses

## Development Workflow

Each feature or fix is built on its own branch (e.g. `feat/conversation-history`) and merged into `main` through a pull request. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`).

## Author

**Marsad Choudhury**, BSc Software Engineering, Manchester Metropolitan University
GitHub: [@Marsad07](https://github.com/Marsad07)