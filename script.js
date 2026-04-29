const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const chatMessages = document.getElementById('chatMessages');
const OPENROUTER_API_KEY = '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';
const MODEL = 'meta-llama/llama-3.1-8b-instruct:free';

function addMessage(content, isUser) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    messageDiv.textContent = content;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    userInput.value = '';

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.href,
                'X-Title': 'Simple OpenRouter Chatbot'
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [{ role: 'user', content: message }]
            })
        });

        const data = await response.json();
        if (data.choices && data.choices[0]) {
            addMessage(data.choices[0].message.content, false);
        } else {
            addMessage(`Error: ${data.error?.message || 'Unknown error'}`, false);
        }
    } catch (error) {
        addMessage(`Error: ${error.message}`, false);
    }
}

sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});
