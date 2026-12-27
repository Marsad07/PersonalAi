import { useState } from 'react'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput';
import type { Message } from './types'

// ChatResponse type is for when flask
type ChatResponse = { reply: string };

function App() {
  // Message state to hold every message in chat, Messages is a list so TS checks each one
  const[messages, setMessages] = useState<Message[]>([]);

  async function handleSend(text: string){
    // Builds a new list with all the old messages + the users message
    const newMessages: Message[] = [...messages, {role: "user", content: text }];

    // Sends it to setMessage 
    setMessages(newMessages);

    // POST new list -> /chat route
    const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
    });
    // Read reply from data
    const data: ChatResponse = await response.json();
    // Add assistants reply to list
    setMessages([...newMessages, {role: "assistant", content: data.reply }]);

  }

  return (
      <div>
          {/* This turns each message into a bubble */}
          {messages.map((msg, index) => (
              <MessageBubble key={index} text={msg.content} role={msg.role} />
          ))}
          {/* This puts the input box on page + hands handleSend down as onSend */}
          {/* so ChatInput can tell App when user hits send */}
          <ChatInput onSend={handleSend} />
      </div>
  )
};

export default App
