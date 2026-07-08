// ============================================
// Main Application - Lord's Recovery Church
// ============================================

// Application State
const App = {
    currentPage: 'home',
    currentHymn: null,
    currentBook: null,
    readerSettings: {
        fontSize: 18,
        darkMode: false
    }
};

// ============================================
// Router - Handle page navigation
// ============================================

const Router = {
    init() {
        // Handle initial load
        this.handleRoute();
        
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Handle navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('href').substring(1);
                this.navigateTo(page);
            });
        });
    },
    
    handleRoute() {
        const hash = window.location.hash.substring(1) || 'home';
        this.navigateTo(hash, false);
    },
    
    navigateTo(page, updateHash = true) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        
        // Show target page
        const targetPage = document.getElementById(page);
        if (targetPage) {
            targetPage.classList.add('active');
            App.currentPage = page;
            
            // Update navigation
            this.updateNavigation(page);
            
            // Load page-specific content
            this.loadPageContent(page);
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Update URL hash
            if (updateHash) {
                window.location.hash = page;
            }
        }
    },
    
    updateNavigation(page) {
        // Update main nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            }
        });
        
        // Update pill nav
        document.querySelectorAll('.pill-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-page') === page) {
                item.classList.add('active');
            }
        });
    },
    
    loadPageContent(page) {
        switch(page) {
            case 'meetings':
                loadMeetings();
                break;
            case 'trainings':
                loadTrainings();
                break;
            case 'conferences':
                loadConferences();
                break;
            case 'bookstore':
                loadBooks();
                break;
            case 'hymnal':
                loadHymns();
                break;
        }
    }
};

// ============================================
// Page Loaders
// ============================================

function loadMeetings() {
    const grid = document.getElementById('meetingsGrid');
    const meetings = EventService.getMeetings();
    
    grid.innerHTML = meetings.map(meeting => createEventCard(meeting)).join('');
}

function loadTrainings() {
    const grid = document.getElementById('trainingsGrid');
    const trainings = EventService.getTrainings();
    
    grid.innerHTML = trainings.map(training => createEventCard(training)).join('');
}

function loadConferences() {
    const grid = document.getElementById('conferencesGrid');
    const conferences = EventService.getConferences();
    
    grid.innerHTML = conferences.map(conference => createEventCard(conference)).join('');
}

function createEventCard(event) {
    return `
        <div class="event-card">
            <div class="event-image">${event.icon}</div>
            <div class="event-content">
                <span class="event-date">${EventService.formatDate(event.date)}</span>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-description">${event.description}</p>
                <div class="event-location">
                    <span>📍</span>
                    <span>${event.location}</span>
                </div>
                <div class="event-footer">
                    <span class="event-time">${event.time}</span>
                    <a href="#" class="event-action">View Details →</a>
                </div>
            </div>
        </div>
    `;
}

async function loadBooks() {
    const grid = document.getElementById('booksGrid');
    
    // Load regular books
    const regularBooks = BookService.getAllBooks();
    
    // Load PDF books
    const pdfBooks = await PDFBooksService.getAllPDFBooks();
    
    // Combine all books
    const allBooks = [...regularBooks, ...pdfBooks];
    
    grid.innerHTML = allBooks.map(book => createBookCard(book)).join('');
    
    // Add filter functionality
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter books
            const category = btn.getAttribute('data-category');
            let filteredBooks;
            
            if (category === 'all') {
                filteredBooks = allBooks;
            } else if (category === 'urdu') {
                // Special filter for Urdu PDF books
                filteredBooks = allBooks.filter(book => book.language === 'urdu' || book.badge === 'Urdu');
            } else {
                filteredBooks = allBooks.filter(book => book.category === category);
            }
            
            grid.innerHTML = filteredBooks.map(book => createBookCard(book)).join('');
        });
    });
}

function createBookCard(book) {
    const badge = book.badge ? `<span class="book-badge">${book.badge}</span>` : '';
    const isPDF = book.type === 'pdf';
    
    return `
        <div class="book-card" data-book-id="${book.id}" ${isPDF ? `data-pdf-path="${book.pdfPath}"` : ''}>
            <div class="book-cover">
                ${badge}
                <span>${book.icon}</span>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                ${book.description ? `<p class="book-description">${book.description}</p>` : ''}
                <div class="book-footer">
                    <span class="book-price">${book.price === 0 ? 'Free' : '$' + book.price.toFixed(2)}</span>
                    <button class="book-action" onclick="${isPDF ? `openPDFBook('${book.id}')` : `openBook(${book.id})`}">
                        ${isPDF ? '📖 Read PDF' : 'Read'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

async function loadHymns() {
    const hymnList = document.getElementById('hymnList');
    const searchInput = document.getElementById('hymnSearch');
    
    try {
        // Ensure hymns are fully loaded before displaying
        await HymnalService.init();
        const hymns = HymnalService.getAllHymns();
        
        console.log(`Loading hymns: ${hymns.length} total hymns loaded`);
        console.log('Hymn sources:', [...new Set(hymns.map(h => h.source))]);
        
        // Display all hymns initially
        hymnList.innerHTML = hymns.map(hymn => createHymnItem(hymn)).join('');
        
        // Clear any existing search
        searchInput.value = '';
        
        // Remove old event listeners by cloning the input
        const newSearchInput = searchInput.cloneNode(true);
        searchInput.parentNode.replaceChild(newSearchInput, searchInput);
        
        // Add search functionality
        newSearchInput.addEventListener('input', UIService.debounce((e) => {
            const query = e.target.value.trim();
            
            if (query === '') {
                // If search is empty, show all hymns
                hymnList.innerHTML = hymns.map(hymn => createHymnItem(hymn)).join('');
            } else {
                // Filter hymns based on search query
                const filteredHymns = HymnalService.searchHymns(query);
                console.log(`Found ${filteredHymns.length} hymns for query: "${query}"`);
                console.log('Sample results:', filteredHymns.slice(0, 3).map(h => ({ 
                    number: h.number, 
                    title: h.title, 
                    source: h.source,
                    language: h.language 
                })));
                hymnList.innerHTML = filteredHymns.map(hymn => createHymnItem(hymn)).join('');
            }
        }, 300));
        
        console.log('Hymns loaded and search initialized successfully');
    } catch (error) {
        console.error('Error loading hymns:', error);
        hymnList.innerHTML = '<div class="error-message">Error loading hymns. Please refresh the page.</div>';
    }
}

// Add event delegation for hymn items (handles both initial load and search results)
document.addEventListener('click', (e) => {
    const hymnItem = e.target.closest('.hymn-item');
    if (hymnItem) {
        const hymnId = hymnItem.getAttribute('data-hymn-id');
        console.log('Clicked hymn ID:', hymnId);
        displayHymn(hymnId);
    }
});

function createHymnItem(hymn) {
    const isUrdu = hymn.language && hymn.language.includes('urdu');
    const urduClass = isUrdu ? 'urdu-text' : '';
    
    return `
        <div class="hymn-item" data-hymn-id="${hymn.uniqueId || hymn.id}">
            <div class="hymn-number ${urduClass}">${hymn.number}</div>
            <div class="hymn-title ${urduClass}">${hymn.title}</div>
            <div class="hymn-category ${urduClass}">${hymn.source}: ${hymn.category.replace('_', ' ')}</div>
        </div>
    `;
}

function displayHymn(hymnId) {
    const hymn = HymnalService.getHymnById(hymnId);
    if (!hymn) {
        console.error('Hymn not found:', hymnId);
        return;
    }
    
    App.currentHymn = hymn;
    
    // Update active state
    document.querySelectorAll('.hymn-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-hymn-id') === hymnId) {
            item.classList.add('active');
        }
    });
    
    // Display lyrics
    const viewer = document.getElementById('lyricsViewer');
    const isUrdu = hymn.language && hymn.language.includes('urdu');
    const urduClass = isUrdu ? 'urdu-text' : '';
    
    // Build title array HTML
    const titleArray = hymn.titleArray || [hymn.title];
    const titlesHTML = titleArray.map(tit => 
        `<span class="urdu">${tit}</span>`
    ).join('<br />');
    
    // Build stanzas HTML with numbered badges
    let stanzasHTML = '';
    
    // Use stanzas array for JSON hymns
    if (hymn.stanzas && hymn.stanzas.length > 0) {
        hymn.stanzas.forEach((stanza, index) => {
            const lines = stanza.split('\n').filter(line => line.trim() !== '');
            const linesHTML = lines.map(line => 
                `<p class="urdu-line" style="margin-bottom: 6px; line-height: 1.6; text-align: center;"><span>${line}</span></p>`
            ).join('');
            
            stanzasHTML += `
                <div class="stanza-card" style="text-align: center;">
                    <div class="stanza-number-badge">
                        ${index + 1}
                    </div>
                    <div class="urdu02" style="text-align: center !important;">
                        ${linesHTML}
                    </div>
                </div>
            `;
        });
    } else if (hymn.lyrics && hymn.lyrics.trim() !== '') {
        // Fallback to lyrics field if no stanzas
        const lyricsLines = hymn.lyrics.split('\n').filter(line => line.trim() !== '');
        const linesHTML = lyricsLines.map(line => 
            `<p class="urdu-line" style="margin-bottom: 6px; line-height: 1.6; text-align: center;"><span>${line}</span></p>`
        ).join('');
        
        stanzasHTML = `
            <div class="stanza-card" style="text-align: center;">
                <div class="urdu02" style="text-align: center !important;">
                    ${linesHTML}
                </div>
            </div>
        `;
    } else {
        // No lyrics found
        stanzasHTML = `
            <div class="stanza-card" style="text-align: center; padding: 40px;">
                <p style="color: #999;">No lyrics available for this hymn.</p>
            </div>
        `;
    }
    
    // Build chorus HTML if exists
    let chorusHTML = '';
    const chorusText = hymn.chorus || '';
    if (chorusText.trim() !== '') {
        const chorusLines = chorusText.split('\n');
        const chorusLinesHTML = chorusLines.map(line => 
            `<p class="urdu-line" style="margin-bottom: 4px; line-height: 1.6; text-align: center;"><span>${line}</span></p>`
        ).join('');
        
        chorusHTML = `
            <div class="chorus-section">
                <div class="chorus-header">
                    <span class="chorus-label urdu">کورس</span>
                </div>
                <div class="urdu02" style="color: #007bb5; text-align: center !important;">
                    ${chorusLinesHTML}
                </div>
            </div>
        `;
    }
    
    // Build audio player HTML
    let audioHTML = '';
    const audioFile = findAudioFile(hymn.number, hymn.source);
    if (audioFile) {
        audioHTML = `
            <div class="audio-player">
                <button class="play-btn" onclick="toggleAudio()" id="playBtn">
                    <span id="playIcon">▶️</span>
                </button>
                <audio id="hymnAudio" src="${audioFile}" preload="none"></audio>
                <div class="audio-info">
                    <span>🎵 Audio Available</span>
                </div>
            </div>
        `;
    }
    
    viewer.innerHTML = `
        <div class="lyrics-content">
            <!-- Hymn Number and Title Alert -->
            <div class="hymn-alert custom-hymn-alert mb-4" style="text-align: center; padding: 16px; border: 2px solid #ff4443; border-radius: 12px; background-color: transparent;">
                <div class="hymn-number-display" style="font-weight: bold; font-size: 1.1rem; color: #ff4443;">
                    ${hymn.number}
                </div>
                
                <div class="hymn-divider my-2" style="border-top: 1px solid #ff4443; opacity: 0.3; margin: 8px 0;"></div>
                
                <div class="hymn-titles" style="line-height: 1.4; font-size: 1.1rem;">
                    ${titlesHTML}
                </div>
            </div>
            
            <!-- Audio Player -->
            ${audioHTML}
            
            <!-- Font Size Controls -->
            <div class="font-controls">
                <button class="font-btn" onclick="adjustFontSize(-2)">A-</button>
                <button class="font-btn" onclick="adjustFontSize(2)">A+</button>
            </div>
            
            <!-- Stanzas -->
            ${stanzasHTML}
            
            <!-- Chorus -->
            ${chorusHTML}
        </div>
    `;
}

// Find audio file for hymn
function findAudioFile(hymnNumber, source) {
    // Determine folder based on source
    let folder = '';
    if (source === 'hymns') {
        folder = 'mp3/hymns';
    } else if (source === 'newsong') {
        folder = 'mp3/newsong';
    } else if (source === 'others') {
        folder = 'mp3/others';
    }
    
    // Try to find the audio file (could be .mp3, .mid, or .midi)
    const extensions = ['.mp3', '.mid', '.midi'];
    for (const ext of extensions) {
        const filePath = `${folder}/${hymnNumber}${ext}`;
        // In a real implementation, you would check if file exists
        // For now, we'll return the path and let the browser handle it
        return filePath;
    }
    
    return null;
}

// Toggle audio playback
function toggleAudio() {
    const audio = document.getElementById('hymnAudio');
    const playIcon = document.getElementById('playIcon');
    
    if (audio) {
        if (audio.paused) {
            audio.play();
            playIcon.textContent = '⏸️';
        } else {
            audio.pause();
            playIcon.textContent = '▶️';
        }
    }
}

// Adjust font size
function adjustFontSize(delta) {
    const viewer = document.getElementById('lyricsViewer');
    const currentSize = parseInt(viewer.style.fontSize) || 18;
    const newSize = Math.max(12, Math.min(28, currentSize + delta));
    viewer.style.fontSize = `${newSize}px`;
}

// ============================================
// Book Reader
// ============================================

function openBook(bookId) {
    const book = BookService.getBookById(parseInt(bookId));
    const content = BookService.getBookContent(parseInt(bookId));
    
    if (!book || !content) {
        alert('Book content not available yet.');
        return;
    }
    
    App.currentBook = { book, content };
    
    // Show reader page
    Router.navigateTo('reader');
    
    // Load book content
    const readerContent = document.getElementById('readerContent');
    readerContent.innerHTML = `
        <h1>${content.title}</h1>
        <p class="book-author">by ${content.author}</p>
        <hr>
        ${content.chapters.map(chapter => `
            <div class="chapter">
                <h2>${chapter.title}</h2>
                <p>${chapter.content}</p>
            </div>
        `).join('')}
    `;
    
    // Apply current settings
    applyReaderSettings();
}

// Open PDF book - In-browser viewer
function openPDFBook(bookId) {
    const book = PDFBooksService.getPDFBookById(bookId);
    
    if (!book) {
        alert('PDF book not found.');
        return;
    }
    
    // Create PDF viewer page with embedded iframe
    const readerContent = document.getElementById('readerContent');
    readerContent.innerHTML = `
        <div class="pdf-reader">
            <div class="pdf-toolbar">
                <button class="reader-back" onclick="Router.navigateTo('bookstore')">← Back to Bookstore</button>
                <h1>${book.title}</h1>
                <p class="book-author">by ${book.author}</p>
            </div>
            <div class="pdf-container" style="padding: 0; background: #525659;">
                <div class="pdf-info" style="display: none;">
                    <div class="pdf-icon">📕</div>
                    <h2>${book.titleUrdu}</h2>
                    <p class="pdf-description">${book.description}</p>
                    <div class="pdf-details">
                        <p><strong>Category:</strong> ${book.category.replace('_', ' ').toUpperCase()}</p>
                        <p><strong>Year:</strong> ${book.year}</p>
                        <p><strong>Language:</strong> Urdu</p>
                    </div>
                    <div class="pdf-actions">
                        <a href="${book.pdfPath}" target="_blank" class="btn btn-primary">
                            📥 Download PDF
                        </a>
                    </div>
                </div>
                <iframe src="${book.pdfPath}" 
                        style="width: 100%; height: 80vh; border: none;" 
                        allowfullscreen
                        webkitallowfullscreen>
                </iframe>
            </div>
        </div>
    `;
    
    // Show reader page
    Router.navigateTo('reader');
    
    // Apply current settings
    applyReaderSettings();
}

function applyReaderSettings() {
    const readerContent = document.getElementById('readerContent');
    if (!readerContent) return;
    
    // Apply font size
    readerContent.style.fontSize = `${App.readerSettings.fontSize}px`;
    
    // Apply dark mode
    if (App.readerSettings.darkMode) {
        readerContent.classList.add('dark-mode');
    } else {
        readerContent.classList.remove('dark-mode');
    }
}

// ============================================
// Event Listeners
// ============================================

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize router
    Router.init();
    
    // Initialize services
    await HymnalService.init();
    await EventService.init();
    
    // Reader controls
    document.getElementById('readerBack')?.addEventListener('click', () => {
        Router.navigateTo('bookstore');
    });
    
    document.getElementById('fontDecrease')?.addEventListener('click', () => {
        if (App.readerSettings.fontSize > 12) {
            App.readerSettings.fontSize -= 2;
            applyReaderSettings();
        }
    });
    
    document.getElementById('fontIncrease')?.addEventListener('click', () => {
        if (App.readerSettings.fontSize < 28) {
            App.readerSettings.fontSize += 2;
            applyReaderSettings();
        }
    });
    
    document.getElementById('toggleDarkMode')?.addEventListener('click', () => {
        App.readerSettings.darkMode = !App.readerSettings.darkMode;
        applyReaderSettings();
    });
    
    // Mobile menu toggle
    document.getElementById('mobileMenuToggle')?.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Check authentication status
    checkAuthStatus();
    
    // If not logged in, redirect to login page
    if (!isLoggedIn()) {
        Router.navigateTo('login');
    } else {
        // Load initial page content
        loadMeetings();
        loadTrainings();
        loadConferences();
    }
    
    console.log('Lord\'s Recovery Church - Pakistan');
    console.log('Application initialized successfully');
});

// Check authentication status and update UI
function checkAuthStatus() {
    const loginNavLink = document.getElementById('loginNavLink');
    const exportLink = document.getElementById('exportUsersLink');
    
    if (loginNavLink) {
        if (isLoggedIn()) {
            const currentUser = getCurrentUser();
            loginNavLink.textContent = `Logout (${currentUser.name})`;
            loginNavLink.onclick = (e) => {
                e.preventDefault();
                logout();
            };
            
            // Show export link only for admin users
            if (exportLink && currentUser.role === 'admin') {
                exportLink.style.display = 'block';
                exportLink.onclick = (e) => {
                    e.preventDefault();
                    exportUsersToJSON();
                };
            }
        } else {
            loginNavLink.textContent = 'Login';
            loginNavLink.onclick = null;
            if (exportLink) {
                exportLink.style.display = 'none';
            }
        }
    }
}

// ============================================
// Authentication Functions
// ============================================

// IMPORTANT: Browser JavaScript CANNOT write to files directly!
// User data is stored in localStorage (browser storage)
// In production, you would need a backend server (Node.js, PHP, etc.)
// to save data to data.json or a database

// Load users from data.json and localStorage
async function loadUsers() {
    try {
        // Load from data.json (default admin users)
        const response = await fetch('data.json');
        const data = await response.json();
        const jsonUsers = data.users || [];
        
        // Load from localStorage (signed up users)
        const localUsers = JSON.parse(localStorage.getItem('churchUsers') || '[]');
        
        // Merge users (avoid duplicates by email)
        const allUsers = [...jsonUsers];
        localUsers.forEach(localUser => {
            if (!allUsers.some(u => u.email === localUser.email)) {
                allUsers.push(localUser);
            }
        });
        
        console.log(`Loaded ${allUsers.length} users (${jsonUsers.length} from data.json, ${localUsers.length} from localStorage)`);
        return allUsers;
    } catch (error) {
        console.error('Error loading users:', error);
        return [];
    }
}

// Save users to localStorage (NOT data.json - browser can't write to files!)
function saveUsers(users) {
    try {
        localStorage.setItem('churchUsers', JSON.stringify(users));
        console.log(`Saved ${users.length} users to localStorage`);
        return true;
    } catch (error) {
        console.error('Error saving users:', error);
        return false;
    }
}

// Export users to data.json (for admin use)
function exportUsersToJSON() {
    const users = JSON.parse(localStorage.getItem('churchUsers') || '[]');
    if (users.length > 0) {
        const dataStr = JSON.stringify({ users: users, sessions: [] }, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'data_export.json';
        link.click();
        URL.revokeObjectURL(url);
        alert(`Exported ${users.length} users to data_export.json\n\nYou can manually merge this with your data.json file.`);
    } else {
        alert('No users to export. localStorage is empty.');
    }
}

// Switch between login and signup tabs
function switchTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';
    }
    
    // Clear error messages
    document.getElementById('loginError').textContent = '';
    document.getElementById('signupError').textContent = '';
}

// Handle login form submission
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorElement = document.getElementById('loginError');
    
    try {
        const users = await loadUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Login successful
            localStorage.setItem('currentUser', JSON.stringify(user));
            errorElement.textContent = 'Login successful! Redirecting...';
            errorElement.style.color = '#28a745';
            
            // Redirect to home page after 1 second
            setTimeout(() => {
                window.location.hash = 'home';
                updateNavigation('home');
            }, 1000);
        } else {
            // Login failed
            errorElement.textContent = 'Invalid email or password';
            errorElement.style.color = '#dc3545';
        }
    } catch (error) {
        errorElement.textContent = 'Error logging in. Please try again.';
        errorElement.style.color = '#dc3545';
    }
});

// Handle signup form submission
document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const errorElement = document.getElementById('signupError');
    
    // Validate passwords match
    if (password !== confirmPassword) {
        errorElement.textContent = 'Passwords do not match';
        errorElement.style.color = '#dc3545';
        return;
    }
    
    try {
        const users = await loadUsers();
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            errorElement.textContent = 'Email already registered';
            errorElement.style.color = '#dc3545';
            return;
        }
        
        // Create new user
        const newUser = {
            id: users.length + 1,
            name,
            email,
            password,
            role: 'user',
            createdAt: new Date().toISOString().split('T')[0]
        };
        
        users.push(newUser);
        await saveUsers(users);
        
        // Auto login after signup
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        errorElement.textContent = 'Account created successfully! Redirecting...';
        errorElement.style.color = '#28a745';
        
        // Redirect to home page after 1 second
        setTimeout(() => {
            window.location.hash = 'home';
            updateNavigation('home');
        }, 1000);
    } catch (error) {
        errorElement.textContent = 'Error creating account. Please try again.';
        errorElement.style.color = '#dc3545';
    }
});

// Check if user is logged in
function isLoggedIn() {
    const currentUser = localStorage.getItem('currentUser');
    return !!currentUser;
}

// Get current user
function getCurrentUser() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

// Logout user
function logout() {
    localStorage.removeItem('currentUser');
    window.location.hash = 'login';
    updateNavigation('login');
}

// Update navigation based on login state
function updateNavigation(page) {
    const loginNavLink = document.getElementById('loginNavLink');
    if (loginNavLink) {
        if (isLoggedIn()) {
            const currentUser = getCurrentUser();
            loginNavLink.textContent = `Logout (${currentUser.name})`;
            loginNavLink.onclick = (e) => {
                e.preventDefault();
                logout();
            };
        } else {
            loginNavLink.textContent = 'Login';
            loginNavLink.onclick = null;
        }
    }
}

// Password Reset Function
function showForgotPassword() {
    const email = prompt('Enter your registered email address:');
    if (!email) return;
    
    loadUsers().then(users => {
        const user = users.find(u => u.email === email);
        
        if (user) {
            // Generate reset code
            const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
            localStorage.setItem(`resetCode_${email}`, resetCode);
            localStorage.setItem(`resetUser_${email}`, email);
            
            // Show reset code (in production, this would be sent via email)
            alert(`Password Reset Code: ${resetCode}\n\n(In production, this would be sent to your email)`);
            
            // Prompt for new password
            const newPassword = prompt('Enter your new password (min 6 characters):');
            
            if (!newPassword || newPassword.length < 6) {
                alert('Password must be at least 6 characters');
                return;
            }
            
            const confirmPassword = prompt('Confirm your new password:');
            
            if (newPassword === confirmPassword) {
                // Update password
                user.password = newPassword;
                saveUsers(users);
                localStorage.removeItem(`resetCode_${email}`);
                localStorage.removeItem(`resetUser_${email}`);
                alert('Password reset successfully! You can now login with your new password.');
            } else {
                alert('Passwords do not match');
            }
        } else {
            alert('Email not found. Please check your email address or sign up for a new account.');
        }
    });
}

// ============================================
// Utility Functions
// ============================================

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        App,
        Router,
        openBook,
        displayHymn
    };
}