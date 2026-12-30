import { useState } from 'react'

// This makes onSend a function which gets text + gives nothing back (void)
type ChatInputProps = {
    onSend: (text: string) => void;
};

function ChatInput(props: ChatInputProps) {
    // This is the text inside input box
    const[text, setText] = useState("")
    return (
        <div className="bar">
            {/* The box always shows what's in text, and every keystroke updates it */}
            <input value={text} onChange={e => setText(e.target.value) } />
            {/* Controled input here for when user clicks send,  it runs the function App gave, then clears the box */}
            <button onClick={() => { props.onSend(text); setText(""); }}>
                Send
            </button>
            <button id="closeBtn" type="button" aria-label="Close" onClick={() => window.close()}>
                x
            </button>
        </div>
    )
};

export default ChatInput;