import { useState } from 'react'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput';
import type { Message } from './types'

// ChatResponse type is for when flask
type ChatResponse = { reply: string };

function App() {
  // Message state to hold every message in chat, Messages is a list so TS checks each one
  const[messages, setMessages] = useState<Message[]>([]);
  // Error state for error msg
  const[error, setError] = useState<string | null>(null);
  
  const [isThinking, setIsThinking] = useState(false);
    
  async function handleSend(text: string){
    // This clears any old errors
    setError(null);

    // Builds a new list with all the old messages + the users message
    const newMessages: Message[] = [...messages, {role: "user", content: text }];

    // Sends it to setMessage 
    setMessages(newMessages);

    setIsThinking(true);
    // POST new list -> /chat route
    try {
            const response = await fetch("http://127.0.0.1:5000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: newMessages }),
            });
        
            if (!response.ok) {
                throw new Error("bad response")
            };

            // Read reply from data
            const data: ChatResponse = await response.json();
            // Add assistants reply to list
            setMessages([...newMessages, {role: "assistant", content: data.reply }]);
    }
    catch {
        setError("Couldn't reach assistant, is the backend still running?")
        // Roll back users message so message that didnt get a reply is removed
        setMessages(messages);
    }
    // This runs after both try/catch, no matter which happened
    finally {
        setIsThinking(false); 
    }
  }

  return (
      <div>
        <div id="messageArea">
            {/* This turns each message into a bubble */}
            {messages.map((msg, index) => (
                <MessageBubble key={index} text={msg.content} role={msg.role} />
            ))}
        </div>
        {/* This puts the input box on page + hands handleSend down as onSend */}
        {/* so ChatInput can tell App when user hits send */}
        {error ? <p>{error}</p> : null}
        {isThinking ? <p>Thinking...</p> : null}
        <ChatInput onSend={handleSend} />
      </div>
  )
};

export default App
