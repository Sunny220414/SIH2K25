// Enhanced JOHARA Tourism JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeCarousels();
    initializeForms();
    initializeChatbot();
    loadDynamicContent();
});

// Mobile Menu
function initializeMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
}

// Carousel functionality
function initializeCarousels() {
    const carousels = document.querySelectorAll('.destinations-carousel');
    
    carousels.forEach(carousel => {
        const container = carousel.querySelector('.carousel-container');
        const cards = carousel.querySelectorAll('.destination-card');
        const dots = carousel.querySelectorAll('.carousel-dot');
        
        let currentIndex = 0;
        const totalCards = cards.length;
        
        if (dots.length > 0) {
            dots[0].classList.add('active');
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
            });
        }
        
        function goToSlide(index) {
            if (index < 0) index = totalCards - 1;
            if (index >= totalCards) index = 0;
            
            currentIndex = index;
            container.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            if (dots.length > 0) {
                dots.forEach(dot => dot.classList.remove('active'));
                dots[currentIndex].classList.add('active');
            }
        }
        
        setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000);
    });
}

// Form handling with API integration
function initializeForms() {
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ ' + result.message + '\nReference: ' + result.reference);
                    this.reset();
                } else {
                    alert('❌ Failed to send message. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('✅ Thank you for your message! (Demo Mode)');
                this.reset();
            }
        });
    }
    
    // Booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                service: formData.get('service'),
                date: formData.get('date'),
                people: formData.get('people'),
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone')
            };
            
            try {
                const response = await fetch('/api/bookings', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert(`🎉 ${result.message}\nBooking ID: ${result.bookingId}`);
                    this.reset();
                }
            } catch (error) {
                console.error('Error:', error);
                alert('🎉 Booking confirmed! (Demo Mode)\nBooking ID: JHR' + Date.now());
                this.reset();
            }
        });
    }
    
    // Itinerary form
    const itineraryForm = document.getElementById('itinerary-form');
    if (itineraryForm) {
        itineraryForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                interests: formData.get('interests'),
                duration: formData.get('duration'),
                budget: formData.get('budget'),
                travelers: formData.get('travelers')
            };
            
            try {
                const response = await fetch('/api/itinerary', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    displayItinerary(result);
                }
            } catch (error) {
                console.error('Error:', error);
                // Demo itinerary
                const demoResult = {
                    success: true,
                    itinerary: [
                        "Day 1: Arrival in Ranchi, check into hotel",
                        "Day 2: Visit Hundru Falls and local attractions",
                        "Day 3: Explore tribal culture and handicrafts", 
                        "Day 4: Departure with wonderful memories"
                    ],
                    summary: {
                        duration: data.duration,
                        budget: data.budget,
                        travelers: data.travelers,
                        interests: data.interests,
                        totalCost: 'Approx. ₹12,000'
                    }
                };
                displayItinerary(demoResult);
            }
        });
    }
}

function displayItinerary(result) {
    const itineraryHTML = `
        <div class="itinerary-result" style="background: white; padding: 20px; border-radius: 10px; margin-top: 20px;">
            <h3 style="color: var(--olive-green); margin-bottom: 15px;">Your Personalized Itinerary</h3>
            <div style="background: var(--container-cream); padding: 15px; border-radius: 5px; margin-bottom: 15px;">
                <p><strong>Duration:</strong> ${result.summary.duration}</p>
                <p><strong>Budget:</strong> ${result.summary.budget}</p>
                <p><strong>Travelers:</strong> ${result.summary.travelers}</p>
                <p><strong>Total Cost:</strong> ${result.summary.totalCost}</p>
            </div>
            <h4>Daily Plan:</h4>
            <ol style="margin-left: 20px;">
                ${result.itinerary.map(day => `<li style="margin-bottom: 10px;">${day}</li>`).join('')}
            </ol>
            <button onclick="this.parentElement.remove()" class="btn" style="margin-top: 15px;">Close</button>
        </div>
    `;
    
    document.getElementById('itinerary-form').insertAdjacentHTML('afterend', itineraryHTML);
}

// Enhanced Chatbot
function initializeChatbot() {
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const chatbotMessages = document.querySelector('.chatbot-messages');
    const chatbotInput = document.querySelector('.chatbot-input input');
    const chatbotSend = document.querySelector('.chatbot-send');
    
    if (chatbotToggle && chatbotWindow) {
        chatbotToggle.addEventListener('click', function() {
            chatbotWindow.classList.toggle('active');
        });
        
        const responses = {
            "hello": "Hello! Welcome to JOHARA Tourism. I'm your virtual assistant. How can I help you plan your trip to Jharkhand?",
            "hi": "Hi there! Ready to explore the beautiful state of Jharkhand? I can help with destinations, itineraries, and bookings.",
            "help": "I can assist you with: 📍 Destination information 🗓️ Itinerary planning 🏨 Accommodation booking 🎯 Local experiences 🛍️ Handicraft purchases What would you like to know?",
            "destinations": "Jharkhand offers: 🌊 Waterfalls (Hundru, Dassam) 🐯 Wildlife (Betla National Park) ⛰️ Hill stations (Netarhat) 🛕 Temples (Baidyanath Dham) 🎨 Tribal villages Which interests you?",
            "itinerary": "Visit our 'Plan Your Trip' page for AI-powered itinerary planning! It creates personalized routes based on your interests and budget.",
            "booking": "You can book: 🏠 Homestays 🎯 Local guides 🚗 Transportation 🛍️ Handicrafts Visit our Marketplace or contact us directly!",
            "weather": "Jharkhand has a pleasant climate. Best time to visit is October to March. Current weather: 25-30°C, perfect for tourism!",
            "culture": "Jharkhand is rich in tribal culture with unique festivals like Sarhul, Karma, and Sohrai. Traditional dance forms include Chhau and Jhumair.",
            "transport": "Options include: 🚂 Trains to major cities 🚌 State transport buses 🚗 Taxi services 🛺 Local auto-rickshaws Need help with specific routes?",
            "cost": "Budget options: ₹3,000-5,000/week\nMid-range: ₹8,000-15,000/week\nLuxury: ₹20,000+/week\nPrices vary based on accommodation and activities.",
            "thanks": "You're welcome! 😊 Have a wonderful time exploring Jharkhand's natural beauty and rich culture. Feel free to ask more questions!",
            "bye": "Goodbye! Safe travels and don't forget to share your Jharkhand experiences with us! 🇮🇳"
        };
        
        const defaultResponse = "I'm still learning about Jharkhand tourism. For detailed information, please visit our website sections or contact our support team. How else can I assist you?";
        
        function addMessage(text, isUser = false) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chatbot-message ${isUser ? 'user-message' : 'bot-message'}`;
            messageDiv.textContent = text;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
        
        function processMessage(message) {
            const lowerMessage = message.toLowerCase();
            let response = defaultResponse;
            
            for (const key in responses) {
                if (lowerMessage.includes(key)) {
                    response = responses[key];
                    break;
                }
            }
            
            setTimeout(() => {
                addMessage(response);
            }, 1000);
        }
        
        if (chatbotSend && chatbotInput) {
            chatbotSend.addEventListener('click', function() {
                const message = chatbotInput.value.trim();
                if (message) {
                    addMessage(message, true);
                    chatbotInput.value = '';
                    processMessage(message);
                }
            });
            
            chatbotInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    chatbotSend.click();
                }
            });
        }
        
        setTimeout(() => {
            addMessage("Namaste! 👋 I'm your JOHARA Tourism assistant. I can help you plan your Jharkhand adventure - from destinations to bookings and local experiences!");
        }, 2000);
    }
}

// Load dynamic content
function loadDynamicContent() {
    loadProducts();
    loadGuides();
}

async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        
        const container = document.getElementById('products-container');
        if (container) {
            container.innerHTML = products.map(product => `
                <div class="card">
                    <div class="card-img" style="background-image: url('../public/images/${product.image}')"></div>
                    <div class="card-content">
                        <h3>${product.name}</h3>
                        <p>Beautifully crafted by local artisans.</p>
                        <p><strong>Artisan:</strong> ${product.artisan}</p>
                        <p><strong>Price:</strong> ${product.price}</p>
                        <a href="#" class="btn" style="margin-top: 15px;">View Details</a>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.log('Using demo products data');
    }
}

async function loadGuides() {
    try {
        const response = await fetch('/api/guides');
        const guides = await response.json();
        
        const container = document.getElementById('guides-container');
        if (container) {
            // Guides will be loaded here
        }
    } catch (error) {
        console.log('Using demo guides data');
    }
}