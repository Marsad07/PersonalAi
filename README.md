# PersonalAi: Character AI Desktop Companion

A floating desktop AI companion built with **React**, **TypeScript** and **Electron**, backed by a **Python Flask** API that talks to **Claude**. The assistant takes on a character's personality, remembers the conversation, and sits on top of your other windows as a small pill-shaped chat bar.

> ✅ **React + TypeScript rebuild complete:** typed components, a production build, and a character-aware "thinking" indicator.

![PersonalAi demo](docs/demo.gif)

---

## Features

- **Floating desktop window**: frameless, transparent and always on top, with a draggable pill-shaped chat bar and a close button
- **React + TypeScript frontend**: typed components (`MessageBubble`, `ChatInput`), typed state, and typed API responses, so mistakes are caught before the app runs
- **AI replies from Claude**, sent through a Flask backend so the API key never ships inside the app
- **Characters defined in config files**: each personality lives in `backend/characters/*.json`, and `.env` picks which one to load
- **Character-aware UI**: the app asks the backend who it is on startup and shows "*Harvey Specter is thinking...*" while waiting for a reply
- **Conversation memory**: the chat history is kept in React state as `{ role, content }` objects and sent with each request, so the character remembers what you said
- **History cap**: only the last 20 messages are sent to Claude, to keep requests fast and cheap
- **Error handling on both sides**: Flask validates input and returns clean JSON errors; the app shows a friendly message and rolls back any message that didn't get a reply
- **Dev and production modes**: Electron loads the Vite dev server while developing and the built files in the packaged app

## How It Works

```
React + TS app (Electron)  --POST /chat { messages }-->  Flask (Python)  --history + system prompt-->  Claude API
         ^                                                   |
         └---------------- JSON { reply } ------------------┘

On startup:  React  --GET /character-->  Flask  -->  { name }
```

1. The user types in `ChatInput`, which passes the text up to `App` through an `onSend` prop
2. `App` adds the message to the `messages` state and POSTs the whole conversation to Flask
3. Flask trims it to the last 20 messages and calls Claude with the character's personality as the system prompt
4. Claude's reply comes back as `{ reply }` and is added to the chat as an assistant message
5. While waiting, the app shows "*\<character name\> is thinking...*"; if anything fails, it shows an error and removes the unanswered message

## Tech Stack

| Area | Tools |
|---|---|
| Frontend | React, TypeScript, Vite, CSS |
| Desktop | Electron (frameless, transparent, always-on-top window) |
| Backend | Python, Flask, flask-cors, python-dotenv |
| AI | Claude API (Anthropic Python SDK) |
| Version control | Git + GitHub (feature branches + pull requests) |

## Project Structure

```
PersonalAi/
├── main.js                    # Electron main process: creates the floating window, loads dev server or built files
├── package.json               # Electron scripts and dependencies
├── frontend/                  # React + TypeScript app (Vite)
│   ├── vite.config.ts
│   └── src/
│       ├── App.tsx            # Chat state, sending messages, errors, thinking indicator, character name
│       ├── ChatInput.tsx      # The pill bar: input, Send and close buttons
│       ├── MessageBubble.tsx  # One chat message (user on the right, assistant on the left)
│       ├── types.ts           # Shared Message type
│       └── index.css          # Floating window styles
└── backend/
    ├── app.py                 # Flask API: POST /chat and GET /character
    ├── requirements.txt       # Python dependencies
    ├── .env.example           # Settings template (copy to .env)
    └── characters/
        └── max.json           # Example original character
```

## Getting Started

**Requirements:** [Node.js](https://nodejs.org/) (LTS), Python 3.12+, and an [Anthropic API key](https://platform.claude.com/).

**1. Clone and install**
```bash
git clone https://github.com/Marsad07/PersonalAi.git
cd PersonalAi
npm install                    # Electron
cd frontend
npm install                    # React app
cd ..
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

**3. Run it in development** (three terminals, in this order)
```bash
python backend/app.py          # terminal 1: Flask on port 5000
cd frontend && npm run dev     # terminal 2: React dev server on port 5173
npm start                      # terminal 3 (project root): the desktop app
```
Start Flask first: the app fetches the character name once when it opens.

**4. Production build**
```bash
cd frontend
npm run build                  # type-checks and builds the React app into frontend/dist
```
The packaged app loads `frontend/dist` instead of the dev server.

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
Each string is a paragraph of the character's personality; they're joined into one system prompt. The `name` is shown in the app's thinking indicator.

## Roadmap

### V1: Core Chat Application ✅
- [x] Electron startup flow and window creation
- [x] User input handling and message display
- [x] Basic conversation memory

### V2: AI Integration ✅
- [x] Flask backend that calls the Claude API (keeps the API key off the client)
- [x] Memory as `{ role, content }` objects, with the history capped at 20 messages
- [x] Error handling in both the app and the backend
- [x] "Thinking" indicator while waiting for a reply
- [x] Floating, frameless, always-on-top window with a pill-shaped chat bar

### React + TypeScript Rebuild ✅
- [x] Frontend rebuilt in React + TypeScript with Vite
- [x] Typed components, state and API responses
- [x] `GET /character` route and character-aware thinking indicator
- [x] Production build loaded by Electron
- [ ] Package as a desktop installer

### V3: Character System 🚧
- [x] Characters defined in config files (personality prompt, name)
- [ ] Character image above the chat area
- [ ] Switch between multiple original characters in the app
- [ ] Prompt caching for the character prompt

### V4: Voice Features
- [ ] Text-to-speech for character replies
- [ ] Voice input

### V5: Character Animations
- [ ] Idle and talking animations
- [ ] Expressions/reactions based on responses

## Development Workflow

Each feature is built on its own branch (e.g. `feat/react-rebuild`) and merged into `main` through a pull request, with small commits that each do one thing.

## Author

**Marsad Choudhury**, BSc Software Engineering, Manchester Metropolitan University
GitHub: [@Marsad07](https://github.com/Marsad07)