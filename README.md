# Lord's Recovery Church - Pakistan

A premium, modern church website platform built with vanilla JavaScript, featuring a Single Page Application (SPA) architecture with iOS/HyperOS-inspired design aesthetics.

## 🎨 Design Features

- **Glassmorphism UI**: Frosted glass effects on navigation and cards
- **Pill-Shaped Navigation**: Floating mobile navigation bar for easy access
- **Soft Geometry**: 14px rounded corners throughout for consistency
- **Fluid Typography**: Responsive text scaling for optimal reading
- **Responsive Design**: Optimized for mobile, tablet, and desktop

## 📱 Platform Sections

### 1. **Home Page**
- Hero section with church branding
- Feature cards showcasing main sections
- Quick access to all platform features

### 2. **Events Hub**
- **Meetings**: Local church gatherings
- **Trainings**: Regional training programs
- **Conferences**: National and international conferences
- Event cards with dates, locations, and descriptions

### 3. **Digital Bookstore**
- Browse ministry literature
- Filter by category (All, New Releases, Popular, Study Materials)
- Book details with pricing
- Integrated online reader

### 4. **Hymnal Viewer**
- Complete hymnal with multiple languages
- Advanced search functionality
- Lyrics display with clean typography
- Support for English, Punjabi, and Urdu hymns

### 5. **Reading Portal**
- Distraction-free reading environment
- Adjustable font sizes (A- / A+)
- Dark mode toggle
- Chapter navigation

## 🛠 Technical Architecture

### File Structure
```
├── index.html          # Main HTML with all page sections
├── css/
│   └── styles.css      # Complete design system (700+ lines)
├── js/
│   ├── data.js         # Sample data for hymns, events, books
│   ├── services.js     # Service layer for data operations
│   └── app.js          # Main application logic & routing
└── README.md           # Project documentation
```

### Key Technologies
- **Vanilla JavaScript**: No build tools required
- **CSS Variables**: Comprehensive design system
- **Hash-based Routing**: SPA navigation without page reloads
- **Responsive Grid**: CSS Grid and Flexbox layouts
- **Glassmorphism**: Backdrop filters for modern UI

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required!

### Installation

1. **Clone or download** the project files
2. **Open** `index.html` in your web browser
3. **That's it!** The application runs entirely in the browser

### Alternative: Local Server (Optional)

For the best experience, serve the files through a local HTTP server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📊 Data Structure

### Hymns (hymns.json structure)
- Traditional hymns
- New songs
- Multi-language support (English, Punjabi, Urdu)
- Searchable by title, lyrics, number, or category

### Events (events.json structure)
- Meetings (local gatherings)
- Trainings (regional programs)
- Conferences (national/international)
- Date, time, location, and description

### Books (books.json structure)
- Ministry literature from Watchman Nee and Witness Lee
- Categories: Popular, Study, New Releases
- Pricing and descriptions
- Full chapter content for reading

## 🎯 Features

### Navigation
- **Desktop**: Top navigation bar with glassmorphism effect
- **Mobile**: Floating pill-shaped navigation bar
- **Smooth Transitions**: Animated page transitions

### Search
- **Hymnal Search**: Real-time search across all hymns
- **Debounced Input**: Optimized performance
- **Multi-field Search**: Title, lyrics, number, category

### Reading Experience
- **Adjustable Font Size**: 12px to 28px range
- **Dark Mode**: Easy on the eyes for night reading
- **Clean Typography**: Optimized line height and spacing
- **Chapter Navigation**: Easy browsing through book content

### Responsive Breakpoints
- **Desktop**: 1200px+ (full navigation)
- **Tablet**: 768px - 1199px (adapted layouts)
- **Mobile**: < 768px (pill navigation, stacked layouts)

## 🎨 Design System

### Colors
- **Primary**: #1a73e8 (Blue)
- **Secondary**: #5f6368 (Gray)
- **Accent**: #34a853 (Green)
- **Background**: Gradient purple/blue

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Fluid Scaling**: Responsive font sizes

### Spacing
- Standardized spacing scale (xs to 2xl)
- Consistent padding and margins
- 14px border radius standard

### Effects
- **Glassmorphism**: Frosted glass overlays
- **Shadows**: Multi-level shadow system
- **Transitions**: Smooth animations (0.2s - 0.5s)

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 🔧 Customization

### Adding New Hymns
Edit `js/data.js` and add entries to the `hymnsData` object:

```javascript
{
    id: 6,
    number: "6",
    title: "Your Hymn Title",
    category: "hymns",
    language: "english",
    lyrics: "Your lyrics here..."
}
```

### Adding New Events
Edit `js/data.js` and add entries to the appropriate event array:

```javascript
{
    id: 5,
    title: "Event Title",
    description: "Event description",
    date: "2025-01-01",
    time: "10:00 AM",
    location: "Location name",
    address: "Full address",
    icon: "📍"
}
```

### Adding New Books
Edit `js/data.js` and add entries to `booksData` and `bookContent`:

```javascript
// In booksData array
{
    id: 9,
    title: "Book Title",
    author: "Author Name",
    price: 15.00,
    category: "popular",
    description: "Book description",
    icon: "📕",
    badge: "New"
}

// In bookContent object
9: {
    title: "Book Title",
    author: "Author Name",
    chapters: [
        {
            title: "Chapter 1",
            content: "Chapter content..."
        }
    ]
}
```

## 🌐 Deployment

### Static Hosting (Recommended)
This is a static website that can be deployed to:
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **GitHub Pages**: Free hosting for public repos
- **Cloudflare Pages**: Fast global CDN
- **Any web server**: Apache, Nginx, etc.

### Deployment Steps
1. Upload all files to your hosting provider
2. Ensure `index.html` is in the root directory
3. Configure custom domain (optional)
4. Enable HTTPS (recommended)

## 📝 License

This project is created for Lord's Recovery Church in Pakistan. All rights reserved.

## 🙏 Acknowledgments

- **Watchman Nee** & **Witness Lee** - Ministry literature
- **Inter Font** - Google Fonts typography
- Design inspiration from iOS and HyperOS

## 📞 Contact

**Lord's Recovery Church - Pakistan**
- 📧 Email: info@lordsrecovery.pk
- 📞 Phone: +92-XXX-XXXXXXX
- 🌐 Website: [Coming Soon]

---

**Built with ❤️ for the Lord's Recovery in Pakistan**