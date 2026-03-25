// Chatbot functionality - independent module
(function() {
    'use strict';

    // Chatbot state
    let chatbotState = {
        isOpen: false,
        messages: []
    };

    // Initialize chatbot when DOM is ready
    function initChatbot() {
        createChatbotHTML();
        attachEventListeners();
    }

    // Create chatbot HTML structure
    function createChatbotHTML() {
        // Create container if it doesn't exist
        if (document.getElementById('chatbot-container')) {
            return;
        }

        const chatbotHTML = `
            <div id="chatbot-container" class="chatbot-hidden">
                <!-- Chatbot Toggle Button -->
                <button id="chatbot-toggle" class="chatbot-toggle" aria-label="Open chat">
                    <i class="fas fa-comments"></i>
                </button>

                <!-- Chatbot Chatbox -->
                <div id="chatbot-box" class="chatbot-box">
                    <!-- Header -->
                    <div class="chatbot-header">
                        <h3>Trek Assistant</h3>
                        <button id="chatbot-close" class="chatbot-close" aria-label="Close chat">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>

                    <!-- Messages Area -->
                    <div id="chatbot-messages" class="chatbot-messages">
                        <div class="chatbot-message bot-message">
                            <p>Hi! 👋 I'm your Trek Assistant. Ask me about treks, costs, best times to visit, or difficulty levels!</p>
                        </div>
                    </div>

                    <!-- Input Area -->
                    <div class="chatbot-input-area">
                        <input 
                            type="text" 
                            id="chatbot-input" 
                            class="chatbot-input" 
                            placeholder="Ask about treks..." 
                            autocomplete="off"
                        >
                        <button id="chatbot-send" class="chatbot-send" aria-label="Send message">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    // Attach event listeners
    function attachEventListeners() {
        const toggleBtn = document.getElementById('chatbot-toggle');
        const closeBtn = document.getElementById('chatbot-close');
        const sendBtn = document.getElementById('chatbot-send');
        const inputField = document.getElementById('chatbot-input');

        toggleBtn.addEventListener('click', toggleChatbot);
        closeBtn.addEventListener('click', closeChatbot);
        sendBtn.addEventListener('click', sendMessage);
        inputField.addEventListener('keypress', handleKeyPress);
    }

    // Toggle chatbot open/close
    function toggleChatbot() {
        const container = document.getElementById('chatbot-container');
        if (chatbotState.isOpen) {
            closeChatbot();
        } else {
            openChatbot();
        }
    }

    // Open chatbot
    function openChatbot() {
        const container = document.getElementById('chatbot-container');
        container.classList.remove('chatbot-hidden');
        container.classList.add('chatbot-visible');
        chatbotState.isOpen = true;
        document.getElementById('chatbot-input').focus();
    }

    // Close chatbot
    function closeChatbot() {
        const container = document.getElementById('chatbot-container');
        container.classList.remove('chatbot-visible');
        container.classList.add('chatbot-hidden');
        chatbotState.isOpen = false;
    }

    // Handle Enter key press
    function handleKeyPress(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    }

    // Send message
    function sendMessage() {
        const inputField = document.getElementById('chatbot-input');
        const userMessage = inputField.value.trim();

        if (!userMessage) {
            return;
        }

        // Add user message to UI
        addMessageToUI(userMessage, 'user');

        // Clear input
        inputField.value = '';
        inputField.focus();

        // Get bot response with slight delay for natural feel
        setTimeout(() => {
            const botResponse = getBotResponse(userMessage);
            addMessageToUI(botResponse, 'bot');
        }, 300);
    }

    // Add message to UI
    function addMessageToUI(message, sender) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}-message`;
        messageDiv.innerHTML = `<p>${escapeHtml(message)}</p>`;

        messagesContainer.appendChild(messageDiv);

        // Auto scroll to latest message
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    // Get bot response based on keywords
    function getBotResponse(userInput) {
        const input = userInput.toLowerCase();

        // Trek recommendations
        if (input.includes('everest')) {
            return "Mount Everest is iconic! 🏔️ The Everest Base Camp Trek takes 12-14 days and is moderately challenging. Best times: Spring (March-May) or Fall (September-November). Costs range from $1,500-$3,000 depending on the operator.";
        }

        if (input.includes('easy trek') || input.includes('easy') || input.includes('beginner')) {
            return "Great! Try these easy treks: Mardi Himal Trek (3-5 days, short duration), Khopra Danda Trek, or Nagarkot to Dhulikhel Trek. All are beginner-friendly! 🥾";
        }

        if (input.includes('gokyo')) {
            return "Gokyo Lakes Trek is stunning! 🏞️ Features turquoise alpine lakes with panoramic mountain views. Takes 12-14 days, moderate-active level. Best in Spring or Fall. Cost: $1,500-$2,500.";
        }

        if (input.includes('annapurna')) {
            return "Annapurna Circuit is one of the world's most diverse treks! 🗻 Takes 15-21 days, active level. It passes through subtropical forests to alpine terrain. Best: Spring/Fall. Cost: $1,200-$2,500.";
        }

        if (input.includes('manaslu')) {
            return "Manaslu Circuit is a challenging trek around the 8th highest mountain! 🏔️ Takes 14-18 days, advanced level. Remote and less crowded. Cost: $1,800-$3,500. Best: Spring/Fall.";
        }

        // Cost-related questions
        if (input.includes('cost') || input.includes('price') || input.includes('budget')) {
            return "Trek costs vary by duration and operator:\n• Short treks (3-5 days): $500-$1,000\n• Medium treks (7-10 days): $1,000-$2,000\n• Long treks (15+ days): $2,000-$4,000+\nThis typically includes guide, accommodation, and meals. 💰";
        }

        if (input.includes('budget') && input.includes('cheap')) {
            return "Budget-friendly options: Short local treks near Kathmandu, guesthouses on major routes, and group tours save money. Try Mardi Himal or Khopra Danda treks! 🎒";
        }

        // Best time to visit
        if (input.includes('best time') || input.includes('when to go') || input.includes('season')) {
            return "Best trekking seasons in Nepal:\n• Spring (March-May): Clear views, warm, wildflowers 🌸\n• Fall (September-November): Crisp air, excellent visibility 🍂\n\nAvoid monsoon (June-August) and extreme winter (December-February). 🗓️";
        }

        if (input.includes('spring')) {
            return "Spring (March-May) is excellent for trekking! 🌸 You get clear mountain views, pleasant temperatures (15-20°C), and blooming rhododendrons. Popular but not overcrowded.";
        }

        if (input.includes('fall') || input.includes('autumn')) {
            return "Fall (September-November) offers the clearest skies and most stable weather! 🍂 Temperatures are cool and comfortable. This is peak season with the best visibility for mountain photography.";
        }

        // Difficulty level
        if (input.includes('difficult') || input.includes('challenging') || input.includes('hard')) {
            return "Challenging treks: Manaslu Circuit, Everest High Passes, Kanchenjunga Base Camp, Upper Mustang. These require high fitness and altitude experience! 💪 Average fitness level often isn't enough.";
        }

        if (input.includes('moderate') || input.includes('medium')) {
            return "Moderate treks: Annapurna Circuit, Everest Base Camp, Langtang Valley, Gokyo Lakes. These are popular for good reason - achievable for fit hikers but require acclimatization! ⛰️";
        }

        // Specific locations
        if (input.includes('kathmandu')) {
            return "Kathmandu is your gateway to Nepal! 🏛️ It's the main hub for trek logistics, supplies, and cultural exploration. Stay a few days before/after trekking to adjust to altitude and explore temples.";
        }

        if (input.includes('duration') || input.includes('how long')) {
            return "Trek durations vary:\n• Short: 2-5 days (Mardi Himal, Khopra Danda)\n• Medium: 7-12 days (Gokyo, Langtang)\n• Long: 14+ days (Annapurna Circuit, Manaslu)\nHow many days can you commit? ⏱️";
        }

        // General trekking tips
        if (input.includes('altitude') || input.includes('acclimatiation')) {
            return "Altitude acclimatization is crucial! 🏔️\n• Ascend slowly\n• Take rest days above 3,000m\n• Stay hydrated\n• At first sign of altitude sickness, descend\n• Most people adapt well given time! 🏥";
        }

        if (input.includes('fitness') || input.includes('prepare')) {
            return "Fitness prep tips:\n• Do cardio training 3 months before\n• Practice hiking with a weighted backpack\n• Build leg strength (squats, lunges)\n• Start easy treks to build confidence\n• Altitude matters more than distance! 💪";
        }

        if (input.includes('equipment') || input.includes('gear') || input.includes('what to bring')) {
            return "Essential gear for trekking:\n• Good hiking boots (broken in!)\n• Layers (wool/synthetic)\n• Rain jacket & backpack cover\n• Trekking poles\n• Headlamp & first aid kit\n• High SPF sunscreen\nMany items available to rent in Kathmandu! 🎒";
        }

        if (input.includes('water')) {
            return "About water on treks:\n• Always purify water (tablets, filter, or boiling)\n• Teahouses provide hot water (safest option)\n• Carry a water bottle & purification tablets\n• Dehydration increases altitude sickness risk! 💧";
        }

        // Help/General
        if (input.includes('hello') || input.includes('hi') || input.includes('help')) {
            return "Hi there! 👋 I can help with:\n• Trek recommendations\n• Best times to visit\n• Duration & difficulty info\n• Cost estimates\n• Packing & fitness tips\n• Altitude & acclimatization\n\nJust ask away! 😊";
        }

        if (input.includes('thank')) {
            return "You're welcome! Enjoy your trek! 🏔️ Feel free to ask if you have more questions. Happy trails! 🥾";
        }

        // Default response
        return "That's a great question! 🤔 I can help with trek recommendations, costs, best seasons, difficulty levels, and general trekking tips. Could you be more specific? For example: ask about 'Everest', 'budget', 'best time', or 'easy treks'. 😊";
    }

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
})();
