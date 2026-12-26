import { useState } from 'react'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput';
import type { Message } from './types'

function App() {
  // Message state to hold every message in chat, Messages is a list so TS checks each one
  const[messages, setMessages] = useState<Message[]>([
      { role: "user", content:"Hello assistant" },
      { role: "assistant", content: "Hello user" } 
  ]);

  function handleSend(text: string){
    // This builds a new list with all the old messages (...messages) + the new one on the end,
    // then setMessages makes React redraw the bubbles
    setMessages([...messages, {role: "user", content: text} ])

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
