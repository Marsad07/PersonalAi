// These are props the bubbles expecting, TS will detect error if either the wrong role or forgetten text is passed through
type MessageBubbleProps = {
    text: string,
    role: "user"|"assistant"
};

// This shows 1 message, user messages are on the right, assistants on the left through textAlign:
function MessageBubble(props: MessageBubbleProps){
      return <p style={{ textAlign: props.role === "user" ? "right" : "left"}}>{props.text}</p>
};
    
export default MessageBubble;