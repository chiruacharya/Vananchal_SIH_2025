
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const filterBtns = document.querySelectorAll('.filter-btn');
const destinationCards = document.querySelectorAll('.destination-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {

        filterBtns.forEach(b => b.classList.remove('active'));
 
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        destinationCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});


const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

function openModal(type) {
    const content = getModalContent(type);
    modalBody.innerHTML = content;
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

closeBtn?.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

function getModalContent(type) {
    const content = {
        emergency: `
            <h2>Emergency Services</h2>
            <div style="display: grid; gap: 1rem; margin-top: 1rem;">
                <div style="padding: 1rem; background: #e04e6dff; border-radius: 8px;">
                    <h3>Police: 100</h3>
                    <p>24/7 police assistance</p>
                </div>
                <div style="padding: 1rem; background: #e04e6dff; border-radius: 8px;">
                    <h3>Fire: 101</h3>
                    <p>Fire emergency services</p>
                </div>
                <div style="padding: 1rem; background: #e04e6dff; border-radius: 8px;">
                    <h3>Ambulance: 108</h3>
                    <p>Medical emergency services</p>
                </div>
                <div style="padding: 1rem; background: #e04e6dff; border-radius: 8px;">
                    <h3>Tourist Helpline: 1363</h3>
                    <p>24/7 tourist assistance</p>
                </div>
            </div>
        `,
        transport: `
            <h2>Transportation</h2>
            <div style="margin-top: 1rem;">
                <h3>Bus Services</h3>
                <p>Regular bus services connect major destinations</p>
                <h3>Taxi Services</h3>
                <p>Book verified taxi services for comfortable travel</p>
                <h3>Train Connectivity</h3>
                <p>Major railway stations: Ranchi, Dhanbad, Bokaro</p>
                <button style="margin-top: 1rem; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">Book Transport</button>
            </div>
        `,
        accommodation: `
            <h2>Accommodation</h2>
            <div style="margin-top: 1rem;">
                <h3>Hotels</h3>
                <p>Luxury and budget hotels available</p>
                <h3>Homestays</h3>
                <p>Experience local culture with authentic homestays</p>
                <h3>Guest Houses</h3>
                <p>Government guest houses for comfortable stay</p>
                <button style="margin-top: 1rem; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">Book Stay</button>
            </div>
        `,
        guide: `
            <h2>Local Guides</h2>
            <div style="margin-top: 1rem;">
                <p>Certified local guides available for authentic experiences</p>
                <h3>Services Include:</h3>
                <ul style="margin: 1rem 0;">
                    <li>Historical site tours</li>
                    <li>Cultural experiences</li>
                    <li>Adventure activities</li>
                    <li>Language assistance</li>
                </ul>
                <button style="margin-top: 1rem; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">Book Guide</button>
            </div>
        `,
        food: `
            <h2>Local Cuisine</h2>
            <div style="margin-top: 1rem;">
                <h3>Traditional Dishes</h3>
                <p>Litti Chokha, Dhuska, Pittha, Rugra</p>
                <h3>Restaurants</h3>
                <p>Find authentic local restaurants and food stalls</p>
                <h3>Food Tours</h3>
                <p>Guided food tours to experience local flavors</p>
                <button style="margin-top: 1rem; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">Find Restaurants</button>
            </div>
        `,
        budget: `
            <h2>Budget Planner</h2>
            <div style="margin-top: 1rem;">
                <p>Plan your trip budget with our smart calculator</p>
                <div style="margin: 1rem 0;">
                    <label>Duration (days): <input type="number" min="1" value="3" style="margin-left: 10px; padding: 5px;"></label>
                </div>
                <div style="margin: 1rem 0;">
                    <label>Budget Type: 
                        <select style="margin-left: 10px; padding: 5px;">
                            <option>Budget</option>
                            <option>Mid-range</option>
                            <option>Luxury</option>
                        </select>
                    </label>
                </div>
                <button style="margin-top: 1rem; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">Calculate Budget</button>
            </div>
        `
    };
    return content[type] || '<h2>Information not available</h2>';
}

function startAR(location) {
    alert(`Starting AR experience for ${location}. This feature will be available soon!`);
}

function startVR(type) {
    alert(`Starting VR experience for ${type}. This feature will be available soon!`);
}

function showMap(location) {
    alert(`Opening map for ${location}. This feature will be available soon!`);
}

const chatbotFab = document.getElementById('chatbot-fab');
const chatbot = document.getElementById('chatbot');
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotSend = document.getElementById('chatbot-send');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotMessages = document.getElementById('chatbot-messages');

chatbotFab?.addEventListener('click', () => {
    chatbot.style.display = 'flex';
    chatbotFab.style.display = 'none';
});

chatbotToggle?.addEventListener('click', () => {
    chatbot.style.display = 'none';
    chatbotFab.style.display = 'block';
});

function sendMessage() {
    const message = chatbotInput.value.trim();
    if (message) {
        
        const userMsg = document.createElement('div');
        userMsg.className = 'message user-message';
        userMsg.innerHTML = `<p>${message}</p>`;
        chatbotMessages.appendChild(userMsg);
        
        chatbotInput.value = '';
        
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'message bot-message';
            botMsg.innerHTML = `<p>${getBotResponse(message)}</p>`;
            chatbotMessages.appendChild(botMsg);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }, 1000);
        
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
}

chatbotSend?.addEventListener('click', sendMessage);
chatbotInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function getBotResponse(message) {
    const responses = {
        'hello': 'Hello! How can I help you explore Jharkhand today?',
        'hi': 'Hi there! What would you like to know about Jharkhand?',
        'destinations': 'Popular destinations include Netarhat, Hundru Falls, Parasnath Hill, and Betla National Park.',
        'weather': 'The best time to visit Jharkhand is from October to March when the weather is pleasant.',
        'food': 'Try local delicacies like Litti Chokha, Dhuska, and Pittha!',
        'transport': 'You can reach Jharkhand by train, bus, or flight. Ranchi is the main hub.',
        'help': 'I can help you with destinations, weather, food, transport, and accommodation information.',
        'default': 'I\'m here to help you explore Jharkhand! Ask me about destinations, weather, food, or transport.'
    };
    
    const lowerMessage = message.toLowerCase();
    for (const key in responses) {
        if (lowerMessage.includes(key)) {
            return responses[key];
        }
    }
    return responses.default;
}

const languageSelect = document.getElementById('languageSelect');
languageSelect?.addEventListener('change', (e) => {
    const selectedLang = e.target.value;
    console.log(`Language changed to: ${selectedLang}`);
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255,255,255,0.98)';
    } else {
        navbar.style.background = 'rgba(255,255,255,0.95)';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    console.log('Jharkhand Tourism Portal loaded successfully!');
});