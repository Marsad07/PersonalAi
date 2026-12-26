import { useState } from 'react'
import MessageBubble from './MessageBubble'
import type { Message } from './types'

function App() {
  // Message state to hold every message in chat, Messages is a list so TS checks each one
  const[messages, setMessages] = useState<Message[]>([
      { role: "user", content:"Hello assistant" },
      { role: "assistant", content: "Hello user" } 
  ]);

  return (
      <div>
          {/* This turns each message into a bubble */}
          {messages.map((msg, index) => (
              <MessageBubble key={index} text={msg.content} role={msg.role} />
          ))}
      </div>
  )
};

export default App
