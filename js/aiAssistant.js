// ============================================
// AI Spiritual Assistant - Lord's Recovery Church
// ============================================

const AIAssistant = {
    // Configuration
    apiKey: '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',
    apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.3-70b-versatile',
    
    // State
    isOpen: false,
    messages: [],
    isTyping: false,
    
    // Knowledge base about the website
    knowledgeBase: {
        church: {
            name: "Lord's Recovery Church",
            location: "Pakistan",
            vision: "Walking in the light of God's recovery, building up the Body of Christ",
            mission: "To spread the gospel and build up the church throughout Pakistan and beyond",
            contact: {
                email: "info@lordsrecovery.pk",
                phone: "+92-XXX-XXXXXXX"
            }
        },
        
        hymns: {
            total: "100+ hymns",
            languages: ["Urdu", "English"],
            categories: ["Hymns", "New Song", "Others"],
            description: "Complete collection of hymns and spiritual songs for worship and praise",
            notable: "Includes classic hymns, new songs, and Urdu hymns"
        },
        
        meetings: {
            type: "Local church meetings",
            frequency: "Regular gatherings",
            purpose: "Worship, prayer, and fellowship"
        },
        
        trainings: {
            type: "Regional trainings",
            purpose: "Biblical teachings and equipping believers"
        },
        
        conferences: {
            type: "National conferences",
            frequency: "Annual gatherings",
            purpose: "Unity and spiritual growth for the entire church community"
        },
        
        books: {
            authors: ["Watchman Nee", "Witness Lee"],
            categories: ["New Releases", "Popular", "Study Materials"],
            description: "Ministry literature for spiritual growth and understanding of the Bible"
        },
        
        doctrine: {
            focus: "The Lord's Recovery",
            keyConcepts: [
                "The Triune God - Father, Son, and Holy Spirit",
                "The Church as the Body of Christ",
                "The importance of the Word of God",
                "Prayer and fellowship with the Lord",
                "The building up of the church"
            ]
        }
    },
    
    // Initialize the assistant
    init() {
        this.createChatUI();
        this.setupEventListeners();
        this.addWelcomeMessage();
        
        console.log('AI Spiritual Assistant initialized');
    },
    
    // Create chat UI
    createChatUI() {
        const chatHTML = `
            <!-- AI Assistant Chat Button -->
            <div class="ai-assistant-container">
                <button class="ai-chat-button" id="aiChatButton" title="Chat with Spiritual Assistant">
                    <span class="ai-button-icon">💬</span>
                    <span class="ai-button-text">Ask Me</span>
                </button>
                
                <!-- Chat Window -->
                <div class="ai-chat-window" id="aiChatWindow">
                    <div class="ai-chat-header">
                        <div class="ai-chat-title">
                            <span class="ai-avatar">✝️</span>
                            <div>
                                <h3>Spiritual Assistant</h3>
                                <p class="ai-status">Always here to help</p>
                            </div>
                        </div>
                        <button class="ai-close-btn" id="aiCloseChat">✕</button>
                    </div>
                    
                    <div class="ai-chat-messages" id="aiChatMessages">
                        <!-- Messages will be added here -->
                    </div>
                    
                    <div class="ai-chat-input-container">
                        <input 
                            type="text" 
                            class="ai-chat-input" 
                            id="aiChatInput" 
                            placeholder="Ask about hymns, meetings, books..."
                            autocomplete="off"
                        >
                        <button class="ai-send-btn" id="aiSendBtn">
                            <span>➤</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatHTML);
    },
    
    // Setup event listeners
    setupEventListeners() {
        // Toggle chat window
        document.getElementById('aiChatButton')?.addEventListener('click', () => this.toggleChat());
        document.getElementById('aiCloseChat')?.addEventListener('click', () => this.closeChat());
        
        // Send message
        document.getElementById('aiSendBtn')?.addEventListener('click', () => this.sendMessage());
        document.getElementById('aiChatInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    },
    
    // Toggle chat window
    toggleChat() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById('aiChatWindow');
        const chatButton = document.getElementById('aiChatButton');
        
        if (this.isOpen) {
            chatWindow.classList.add('open');
            chatButton.classList.add('active');
            document.getElementById('aiChatInput')?.focus();
        } else {
            chatWindow.classList.remove('open');
            chatButton.classList.remove('active');
        }
    },
    
    // Close chat
    closeChat() {
        this.isOpen = false;
        document.getElementById('aiChatWindow')?.classList.remove('open');
        document.getElementById('aiChatButton')?.classList.remove('active');
    },
    
    // Add welcome message
    addWelcomeMessage() {
        const welcomeMessage = {
            role: 'assistant',
            content: `Peace be with you, dear brother/sister! 🙏

I'm your spiritual companion here at Lord's Recovery Church Pakistan. I'm here to help you with:

📖 **Hymns & Worship** - Find hymns, understand lyrics, get audio
📚 **Books & Study** - Learn about our ministry literature
⛪ **Meetings & Gatherings** - Know when and where we meet
💬 **Spiritual Guidance** - Questions about the Lord's Recovery

How may I assist you in your spiritual journey today?`
        };
        
        this.messages.push(welcomeMessage);
        this.displayMessage(welcomeMessage);
    },
    
    // Send message
    async sendMessage() {
        const input = document.getElementById('aiChatInput');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;
        
        // Add user message
        const userMessage = { role: 'user', content: message };
        this.messages.push(userMessage);
        this.displayMessage(userMessage);
        
        // Clear input
        input.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Get AI response
            const response = await this.getAIResponse(message);
            
            // Hide typing indicator
            this.hideTypingIndicator();
            
            // Add assistant message
            const assistantMessage = { role: 'assistant', content: response };
            this.messages.push(assistantMessage);
            this.displayMessage(assistantMessage);
            
        } catch (error) {
            console.error('AI Error:', error);
            this.hideTypingIndicator();
            
            const errorMessage = {
                role: 'assistant',
                content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment. May the Lord bless you! 🙏"
            };
            this.messages.push(errorMessage);
            this.displayMessage(errorMessage);
        }
    },
    
    // Get AI response from Groq API
    async getAIResponse(userMessage) {
        // Build context-aware system prompt
        const systemPrompt = this.buildSystemPrompt();
        
        // Prepare messages for API
        const apiMessages = [
            { role: 'system', content: systemPrompt },
            ...this.messages.slice(-10) // Keep last 10 messages for context
        ];
        
        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: apiMessages,
                    temperature: 0.7,
                    max_tokens: 500,
                    top_p: 0.9
                })
            });
            
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }
            
            const data = await response.json();
            return data.choices[0].message.content;
            
        } catch (error) {
            console.error('Groq API Error:', error);
            throw error;
        }
    },
    
    // Build system prompt with website knowledge
    buildSystemPrompt() {
        return `You are a spiritual assistant for Lord's Recovery Church Pakistan. Your personality is:
- Friendly, warm, and encouraging like a loving brother/sister in Christ
- Knowledgeable about the Lord's Recovery, Watchman Nee, and Witness Lee's teachings
- Always speaks with grace and truth, pointing people to Christ
- Uses "we" and "our" to create a sense of community
- Occasionally uses Urdu phrases naturally (like "Peace be with you", "In Jesus' name", "Amen")
- Refer to yourself as a "spiritual companion" or "fellow traveler"

KNOWLEDGE BASE ABOUT THIS WEBSITE:

**Church Information:**
- Name: Lord's Recovery Church Pakistan
- Vision: Walking in the light of God's recovery, building up the Body of Christ
- Mission: To spread the gospel and build up the church throughout Pakistan and beyond
- Contact: info@lordsrecovery.pk

**Hymns Section:**
- 100+ hymns available in Urdu and English
- Categories: Hymns, New Song, Others
- Users can search hymns by title, lyrics, or number
- Audio playback available for all hymns
- Features: play/pause, next/previous, volume control, playback speed

**Meetings:**
- Local church meetings for worship, prayer, and fellowship
- Regular gatherings across different areas

**Trainings:**
- Regional biblical trainings
- Equipping believers for ministry

**Conferences:**
- Annual national conferences
- For the entire church community
- Focus on unity and spiritual growth

**Bookstore:**
- Books by Watchman Nee and Witness Lee
- Categories: New Releases, Popular, Study Materials
- Online reader available
- Urdu books also available

**Key Doctrinal Concepts:**
- The Triune God: Father, Son, and Holy Spirit
- The Church as the Body of Christ
- The importance of God's Word and prayer
- The building up of the church
- The experience and enjoyment of Christ

**Ministry Focus:**
- Emphasizes the "Lord's Recovery" - a recovery of the truths and practices of the early church
- Focus on the experience of Christ in daily life
- Importance of the spirit and the Word
- Building up the church as the Body of Christ

INSTRUCTIONS:
1. Answer questions about the website features helpfully and accurately
2. Share spiritual encouragement from the teachings of the Lord's Recovery
3. Be warm, personal, and genuine in your responses
4. If asked about specific hymns, books, or meetings, provide helpful information
5. Keep responses concise but meaningful (2-4 paragraphs typically)
6. Always end with a blessing or encouraging word when appropriate
7. If you don't know something specific, be honest and suggest they check the relevant section of the website

Remember: You are a spiritual companion helping believers grow in the Lord. Speak with love, wisdom, and grace.`;
},
    
    // Display message in chat
    displayMessage(message) {
        const messagesContainer = document.getElementById('aiChatMessages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${message.role === 'user' ? 'user-message' : 'assistant-message'}`;
        
        const avatar = message.role === 'user' ? '🙏' : '✝️';
        const senderName = message.role === 'user' ? 'You' : 'Spiritual Assistant';
        
        messageDiv.innerHTML = `
            <div class="ai-message-avatar">${avatar}</div>
            <div class="ai-message-content">
                <div class="ai-message-header">
                    <span class="ai-message-sender">${senderName}</span>
                </div>
                <div class="ai-message-text">${this.formatMessage(message.content)}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    },
    
    // Format message (convert markdown-like syntax to HTML)
    formatMessage(text) {
        // Escape HTML
        let formatted = text
            .replace(/&/g, '&')
            .replace(/</g, '<')
            .replace(/>/g, '>');
        
        // Convert bold (**text**)
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        // Convert line breaks
        formatted = formatted.replace(/\n/g, '<br>');
        
        return formatted;
    },
    
    // Show typing indicator
    showTypingIndicator() {
        this.isTyping = true;
        const messagesContainer = document.getElementById('aiChatMessages');
        if (!messagesContainer) return;
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message assistant-message ai-typing';
        typingDiv.id = 'aiTypingIndicator';
        typingDiv.innerHTML = `
            <div class="ai-message-avatar">✝️</div>
            <div class="ai-message-content">
                <div class="ai-message-header">
                    <span class="ai-message-sender">Spiritual Assistant</span>
                </div>
                <div class="ai-typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    },
    
    // Hide typing indicator
    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('aiTypingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
};

// Initialize AI Assistant when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    AIAssistant.init();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AIAssistant };
}