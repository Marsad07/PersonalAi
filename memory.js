// Array to store the conversation, in order as {role, content} objects
const chatMemory = new Array();

// storeMemory now saves 1 message with who said it(role) and what they said (content)
function storeMemory(role, content) {
    console.log("storeMemory is running mate");
    // chatMemory is needed to send whole conversation to Flask
    chatMemory.push({role, content});  // This is a shorthand for {role: role, content: content}
    console.log(chatMemory);
}
export { storeMemory, chatMemory };