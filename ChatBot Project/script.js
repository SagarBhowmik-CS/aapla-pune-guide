const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// --- GEMINI API FUNCTION ---
async function callGemini(prompt, loadingMessage = "✨ Thinking...") {
const thinkingMessage = appendMessage(loadingMessage, 'bot', true);
            
let chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
const payload = { contents: chatHistory };
const apiKey = ""; // This will be handled by the environment
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

try {
    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) throw new Error(`API call failed with status: ${response.status}`);

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (text) {
        thinkingMessage.innerHTML = `<p>${text.trim().replace(/\*/g, '')}</p>`;
    } else {
        thinkingMessage.innerHTML = `<p>Sorry, I couldn't generate a response. Please try again.</p>`;
    }
    } catch (error) {
        console.error("Gemini API call error:", error);
        thinkingMessage.innerHTML = `<p>An error occurred. Please check your connection or the console for details.</p>`;
    }
}

        // --- CHATBOT LOGIC ---
function getBotResponse(message) {
    const lowerCaseMessage = message.toLowerCase();

    // --- Question 1: Famous Foods ---
    if (lowerCaseMessage.includes('food') || lowerCaseMessage.includes('eat')) {
        return "Here are some must-try foods in Pune:\n- **Misal Pav** at Bedekar Tea Stall\n- **Vada Pav** at JJ Garden\n- **Mastani** at Sujata Mastani\n- **Shrewsbury Biscuits** from Kayani Bakery";
    } 
    // --- Question 2: Best Places to Visit ---
    else if (lowerCaseMessage.includes('visit') || lowerCaseMessage.includes('places') || lowerCaseMessage.includes('see')) {
         return "Pune has many amazing places to visit!\n- **Historical:** Shaniwar Wada, Aga Khan Palace, Sinhagad Fort.\n- **Fun/Relaxing:** Rajiv Gandhi Zoo, Pawna Lake, Parvati Hill.";
    }
    // --- Question 3: History of Pune ---
    else if (lowerCaseMessage.includes('history') || lowerCaseMessage.includes('about pune')) {
        return "Pune, known as the 'Oxford of the East', has a rich history. It was the political center of the Maratha Empire in the 18th century and played a crucial role in India's fight for independence. It's a city that beautifully blends its past with modernity.";
    }
    // --- Question 4: Fun Activities ---
    else if (lowerCaseMessage.includes('fun') || lowerCaseMessage.includes('activities') || lowerCaseMessage.includes('do')) {
         return "Looking for fun? You can try:\n- **Shopping** on FC Road or Laxmi Road\n- **Trekking** at Sinhagad Fort\n- **Boating** at Pawna Lake\n- **Exploring** the cafes in Koregaon Park";
    }
    // --- NEW: Added specific check for "Historical Place" ---
    else if (lowerCaseMessage.includes('historical')) {
        return "Pune is full of history! Don't miss these top spots:\n- **Shaniwar Wada:** The grand seat of the Peshwas.\n- **Aga Khan Palace:** Known for its ties to India's freedom movement.\n- **Sinhagad Fort:** A majestic hill fortress with stunning views.\n- **Pataleshwar Caves:** An 8th-century rock-cut temple.";
    }
    // --- AI-Powered response for specific places ---
    else if (lowerCaseMessage.includes('shaniwar wada') || lowerCaseMessage.includes('aga khan palace') || lowerCaseMessage.includes('sinhagad fort')) {
        const prompt = `Act as a friendly tour guide for Pune. Briefly and engagingly describe the history and significance of ${lowerCaseMessage} for a tourist. Keep it under 100 words.`;
        callGemini(prompt, `✨ Fetching details for you...`);
    }
    // --- Default Greeting & Help ---
    else if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
        return 'Namaskar! How can I help you explore Pune today?';
    }
    // --- Fallback for unknown questions ---
    else {
        return "I'm not sure about that. You can ask me about famous food, places to visit, fun activities, or the history of Pune.";
    }
        }



        // --- UI & EVENT HANDLERS ---
function sendMessage() {
    const messageText = userInput.value.trim();
    if (messageText === '') return;

    appendMessage(messageText, 'user');
    userInput.value = '';

    // A short delay to simulate the bot "thinking"
    setTimeout(() => {
        const botResponse = getBotResponse(messageText);
        if (botResponse) { // Only append if a direct response is returned
            appendMessage(botResponse, 'bot');
        }
    }, 500);
}

function appendMessage(text, sender, isLoading = false) {
    const messageWrapper = document.createElement('div');
    const messageElement = document.createElement('div');

    messageWrapper.classList.add('flex', 'mb-4');
    messageElement.classList.add('p-3', 'rounded-lg', 'max-w-xs');
    messageElement.style.whiteSpace = 'pre-wrap';

    if (isLoading) {
        messageElement.innerHTML = `<div class="flex items-center"><div class="spinner mr-2"></div><span>${text}</span></div>`;
    } else {
        const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        messageElement.innerHTML = `<p>${formattedText}</p>`;
    }
    
    if (sender === 'user') {
        messageWrapper.classList.add('justify-end');
        messageElement.classList.add('bg-orange-600', 'text-white');
    } else {
        messageWrapper.classList.add('justify-start');
        messageElement.classList.add('bg-orange-100', 'text-gray-800');
    }

        messageWrapper.appendChild(messageElement);
        chatBox.appendChild(messageWrapper);
        chatBox.scrollTop = chatBox.scrollHeight;
        return messageElement;
    }

    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
});