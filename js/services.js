// ============================================
// Services for Lord's Recovery Church
// ============================================

// Hymnal Service - Handles hymn data operations
const HymnalService = {
    // Cache for merged hymns
    allHymns: [],
    isInitialized: false,
    
    // Initialize and load all hymn data
    async init() {
        if (this.isInitialized) {
            return this.allHymns;
        }
        
        // Load data from JSON files
        await loadHymnData();
        
        // Create unique IDs for all hymns to avoid conflicts
        this.allHymns = [
            ...hymnsData.hymns.map(hymn => ({ 
                ...hymn, 
                source: 'hymns',
                uniqueId: `hymns_${hymn.id || hymn.number}` 
            })),
            ...hymnsData.newsong.map(hymn => ({ 
                ...hymn, 
                source: 'newsong',
                uniqueId: `newsong_${hymn.id || hymn.number}` 
            })),
            ...hymnsData.others.map(hymn => ({ 
                ...hymn, 
                source: 'others',
                uniqueId: `others_${hymn.id || hymn.number}` 
            }))
        ];
        
        this.isInitialized = true;
        console.log(`Loaded ${this.allHymns.length} total hymns from JSON files`);
        console.log('Hymns by source:', {
            hymns: this.allHymns.filter(h => h.source === 'hymns').length,
            newsong: this.allHymns.filter(h => h.source === 'newsong').length,
            others: this.allHymns.filter(h => h.source === 'others').length
        });
        return this.allHymns;
    },
    
    // Find hymn by number across all sources
    findHymnByNumber(number) {
        const allHymns = [
            ...hymnsData.hymns,
            ...hymnsData.newsong,
            ...hymnsData.others
        ];
        return allHymns.find(h => h.number == number);
    },
    
    // Get all hymns
    getAllHymns() {
        if (this.allHymns.length === 0) {
            this.init();
        }
        return this.allHymns;
    },
    
    // Search hymns by title, lyrics, or number
    searchHymns(query) {
        const searchTerm = query.toLowerCase().trim();
        if (!searchTerm) {
            return this.getAllHymns();
        }
        
        console.log(`Searching for: "${searchTerm}" in ${this.allHymns.length} hymns`);
        
        const results = this.allHymns.filter(hymn => {
            // Search in title (handle both string and array)
            const title = Array.isArray(hymn.title) ? hymn.title[0] : hymn.title;
            const titleMatch = title && title.toLowerCase().includes(searchTerm);
            
            // Search in number
            const numberMatch = hymn.number && hymn.number.toString().includes(searchTerm);
            
            // Search in lyrics
            const lyricsMatch = hymn.lyrics && hymn.lyrics.toLowerCase().includes(searchTerm);
            
            // Search in category
            const categoryMatch = hymn.category && hymn.category.toLowerCase().includes(searchTerm);
            
            // Search in language
            const languageMatch = hymn.language && hymn.language.toLowerCase().includes(searchTerm);
            
            return titleMatch || numberMatch || lyricsMatch || categoryMatch || languageMatch;
        });
        
        console.log(`Total matches: ${results.length}`);
        return results;
    },
    
    // Get hymn by ID
    getHymnById(id) {
        const hymn = this.allHymns.find(hymn => hymn.uniqueId === id || hymn.id === id);
        if (!hymn) {
            console.warn(`Hymn not found with id: ${id}`);
        }
        return hymn;
    },
    
    // Get hymns by category
    getHymnsByCategory(category) {
        return this.allHymns.filter(hymn => hymn.category === category);
    },
    
    // Get hymns by language
    getHymnsByLanguage(language) {
        return this.allHymns.filter(hymn => hymn.language === language);
    }
};

// Event Service - Handles event data operations
const EventService = {
    // Initialize events data
    async init() {
        if (typeof loadEventsData === 'function') {
            await loadEventsData();
        }
        return this;
    },
    
    // Get all meetings
    getMeetings() {
        return eventsData.meetings || [];
    },
    
    // Get all trainings
    getTrainings() {
        return eventsData.trainings || [];
    },
    
    // Get all conferences
    getConferences() {
        return eventsData.conferences || [];
    },
    
    // Get all events
    getAllEvents() {
        return {
            meetings: this.getMeetings(),
            trainings: this.getTrainings(),
            conferences: this.getConferences()
        };
    },
    
    // Get event by ID
    getEventById(id, type) {
        const events = eventsData[type];
        return events.find(event => event.id === id);
    },
    
    // Get upcoming events
    getUpcomingEvents(days = 30) {
        const today = new Date();
        const futureDate = new Date();
        futureDate.setDate(today.getDate() + days);
        
        const allEvents = [
            ...eventsData.meetings.map(e => ({ ...e, type: 'meetings' })),
            ...eventsData.trainings.map(e => ({ ...e, type: 'trainings' })),
            ...eventsData.conferences.map(e => ({ ...e, type: 'conferences' }))
        ];
        
        return allEvents.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= today && eventDate <= futureDate;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));
    },
    
    // Format date for display
    formatDate(dateString) {
        const date = new Date(dateString);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    },
    
    // Get events for a specific date
    getEventsByDate(dateString) {
        const allEvents = [
            ...eventsData.meetings.map(e => ({ ...e, type: 'meetings' })),
            ...eventsData.trainings.map(e => ({ ...e, type: 'trainings' })),
            ...eventsData.conferences.map(e => ({ ...e, type: 'conferences' }))
        ];
        
        return allEvents.filter(event => event.date === dateString);
    }
};

// Book Service - Handles bookstore data operations
const BookService = {
    // Get all books
    getAllBooks() {
        return booksData;
    },
    
    // Get book by ID
    getBookById(id) {
        return booksData.find(book => book.id === id);
    },
    
    // Get books by category
    getBooksByCategory(category) {
        if (category === 'all') {
            return this.getAllBooks();
        }
        return booksData.filter(book => book.category === category);
    },
    
    // Search books
    searchBooks(query) {
        const searchTerm = query.toLowerCase().trim();
        if (!searchTerm) {
            return this.getAllBooks();
        }
        
        return booksData.filter(book => {
            const titleMatch = book.title.toLowerCase().includes(searchTerm);
            const authorMatch = book.author.toLowerCase().includes(searchTerm);
            const descriptionMatch = book.description.toLowerCase().includes(searchTerm);
            
            return titleMatch || authorMatch || descriptionMatch;
        });
    },
    
    // Get book content
    getBookContent(bookId) {
        return bookContent[bookId] || null;
    },
    
    // Get featured books (with badges)
    getFeaturedBooks() {
        return booksData.filter(book => book.badge !== null);
    }
};

// UI Service - Handles UI interactions
const UIService = {
    // Show loading spinner
    showLoading(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = '<div class="loading-spinner">Loading...</div>';
        }
    },
    
    // Hide loading spinner
    hideLoading(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = '';
        }
    },
    
    // Smooth scroll to element
    scrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    },
    
    // Debounce function for search
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Initialize services
document.addEventListener('DOMContentLoaded', () => {
    // Initialize hymnal service
    HymnalService.init();
    
    console.log('Services initialized successfully');
});

// Export services for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        HymnalService,
        EventService,
        BookService,
        UIService
    };
}