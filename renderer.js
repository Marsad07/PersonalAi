import { storeMemory, chatMemory } from './memory.js';

const BACKEND_URL = "http://127.0.0.1:5000"; // Flask server address (change here when deployed)

// Adds one message to the bottom of the chat area.
// textContent so typed HTML/scripts are shown as text, not run.
function addMessage(text) {
    const p = document.createElement("p");
    p.textContent = text;
    document.getElementById("messageArea").appendChild(p);
    return p;  // Hands back the <p> element so i can remove it later
}

async function handleUserMessage() {
    // Retrieve the text currently entered by the user.
    const message = document.getElementById('userInput').value;

    // This stops empty messages being sent (trim removes spaces so "   " counts as empty)
    if (!message.trim()) return;

    // Show the user's message in the chat and add it to memory.
    addMessage(message);
    storeMemory("user", message);

    // Clears input box after send
    document.getElementById('userInput').value = "";

    // This shows "Thinking..." while waiting, it keeps hold of <p> so i can remove it later
    const thinking = addMessage("Thinking...");

    // Sends conversation to Flask and waits for the reply (null = something went wrong)
    const reply = await sendToBackend();

    thinking.remove();  // reply's back (or failed) so this removes the "Thinking..." message

    // This is the error path where it shows a friendly message, undoes the unanswered user message, then stops
    if (reply === null) {
        addMessage("Sorry, I'm having trouble connecting to the backend.");
        chatMemory.pop();   // removes the last item (the user message that never got a reply)
        return;             // exits early so nothing below runs
    }

    // This is the success path which is only reached if there was no error
    addMessage(reply);
    storeMemory("assistant", reply);
}

function setupEventListeners() {
    // Find the Send button and listen for click events.
    document.getElementById('sendButton').addEventListener("click", handleUserMessage);

    // Find the close button and close the window when its clicked
    // (Arrow function is used here so it only runs on click, not straight away)
    document.getElementById('closeBtn').addEventListener("click", () => window.close());
}

// Sends the whole conversation to the Flask backend and returns the reply
async function sendToBackend() { // async because any function using "await" must be marked async
    try {
        const response = await fetch(`${BACKEND_URL}/chat`, { // where it's sending to

            method: "POST", // POST because the /chat route only accepts POST
            // Headers = labels about the request (key: value)
            // Content-Type says what format the body is in -> JSON
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: chatMemory }) // the data, as JSON text
        });

        // Flask replied, but with an error
        if (!response.ok) {
            return null;
        }
        const data = await response.json(); // turns the JSON reply into a JS object
        return data.reply;

    } catch (error) { // This is where fetch couldn't reach backend at all
        console.error("Error sending message to backend:", error); // Shows the real error in DevTools
        return null; // null = failed (handleUserMessage() shows the friendly message)
    }
}

setupEventListeners();