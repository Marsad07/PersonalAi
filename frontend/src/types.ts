// The shape of every chat message, its shared so any component can import it 
export type Message = {
    role: "user" | "assistant"; // API only accepts these roles so anything else gets flagged
    content: string;            // This is the actual text of the message
};