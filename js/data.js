// ============================================
// Data Loading for Lord's Recovery Church
// ============================================

// Storage for loaded hymns
let hymnsData = {
    hymns: [],
    newsong: [],
    others: []
};

// Load JSON data files
async function loadHymnData() {
    try {
        // Load hymns.json
        const hymnsResponse = await fetch('Hymns/hymns.json');
        const hymnsRaw = await hymnsResponse.json();
        hymnsData.hymns = parseHymnalNetData(hymnsRaw, 'hymns');
        
        // Load newsong.json
        const newsongResponse = await fetch('Hymns/newsong.json');
        const newsongRaw = await newsongResponse.json();
        hymnsData.newsong = parseHymnalNetData(newsongRaw, 'new_songs');
        
        // Load others.json
        const othersResponse = await fetch('Hymns/others.json');
        const othersRaw = await othersResponse.json();
        hymnsData.others = parseHymnalNetData(othersRaw, 'others');
        
        console.log('Hymn data loaded successfully');
        return hymnsData;
    } catch (error) {
        console.error('Error loading hymn data:', error);
        return null;
    }
}

// Parse hymnal.net JSON format to our format
function parseHymnalNetData(rawData, category) {
    const parsed = [];
    
    for (const [key, hymn] of Object.entries(rawData)) {
        // Extract title (use first title from array)
        const titleArray = Array.isArray(hymn.title) ? hymn.title : [hymn.title];
        const mainTitle = titleArray[0] || '';
        
        // Extract stanzas from content array
        let stanzas = [];
        if (Array.isArray(hymn.content)) {
            stanzas = hymn.content.map(stanza => {
                if (Array.isArray(stanza)) {
                    return stanza.join('\n');
                }
                return stanza;
            });
        }
        
        // Extract chorus if available
        let chorus = '';
        if (Array.isArray(hymn.chorus) && hymn.chorus.length > 0) {
            chorus = hymn.chorus.join('\n');
        }
        
        // Build formatted lyrics with proper stanza and chorus structure
        let formattedLyrics = '';
        
        // Add stanzas
        if (stanzas.length > 0) {
            formattedLyrics = stanzas.join('\n\n');
        }
        
        // Add chorus if exists
        if (chorus) {
            formattedLyrics += '\n\n--- چورس ---\n' + chorus;
        }
        
        parsed.push({
            id: parseInt(hymn.id) || parseInt(key),
            number: hymn.id || key,
            title: mainTitle,
            titleArray: titleArray, // Keep all titles for reference
            category: category,
            language: 'urdu_punjabi', // These are primarily Urdu/Punjabi hymns
            lyrics: formattedLyrics,
            stanzas: stanzas,
            chorus: chorus,
            cat: hymn.cat,
            subcat: hymn.subcat
        });
    }
    
    return parsed;
}

// Events data loaded from JSON files
let eventsData = {
    meetings: [],
    trainings: [],
    conferences: []
};

// Load events from JSON files
async function loadEventsData() {
    try {
        // Load meetings.json
        const meetingsResponse = await fetch('data/meetings.json');
        eventsData.meetings = await meetingsResponse.json();
        
        // Load trainings.json
        const trainingsResponse = await fetch('data/trainings.json');
        eventsData.trainings = await trainingsResponse.json();
        
        // Load conferences.json
        const conferencesResponse = await fetch('data/conferences.json');
        eventsData.conferences = await conferencesResponse.json();
        
        console.log('Events data loaded successfully from JSON files');
        return eventsData;
    } catch (error) {
        console.error('Error loading events data:', error);
        // Fallback: try relative path
        try {
            const meetingsResponse = await fetch('data/meetings.json');
            eventsData.meetings = await meetingsResponse.json();
            const trainingsResponse = await fetch('data/trainings.json');
            eventsData.trainings = await trainingsResponse.json();
            const conferencesResponse = await fetch('data/conferences.json');
            eventsData.conferences = await conferencesResponse.json();
        } catch (e2) {
            console.error('Fallback also failed:', e2);
        }
        return eventsData;
    }
}

const booksData = [
    {
        id: 1,
        title: "The Normal Christian Life",
        author: "Watchman Nee",
        price: 15.00,
        category: "popular",
        description: "A foundational book on the Christian life and the experience of Christ.",
        icon: "📕",
        badge: "Bestseller"
    },
    {
        id: 2,
        title: "The Spiritual Man",
        author: "Watchman Nee",
        price: 18.00,
        category: "study",
        description: "A comprehensive study of the three parts of man - spirit, soul, and body.",
        icon: "📗",
        badge: null
    },
    {
        id: 3,
        title: "The Knowledge of Life",
        author: "Watchman Nee",
        price: 12.00,
        category: "study",
        description: "Understanding the spiritual life and growth in Christ.",
        icon: "📘",
        badge: null
    },
    {
        id: 4,
        title: "The Economy of God",
        author: "Witness Lee",
        price: 20.00,
        category: "popular",
        description: "A profound revelation of God's eternal plan and purpose.",
        icon: "📙",
        badge: "New"
    },
    {
        id: 5,
        title: "The Glorious Church",
        author: "Watchman Nee",
        price: 16.00,
        category: "popular",
        description: "A vision of the church as the Body of Christ.",
        icon: "📔",
        badge: null
    },
    {
        id: 6,
        title: "The Normal Church Life",
        author: "Watchman Nee",
        price: 14.00,
        category: "study",
        description: "Principles for healthy church life and practice.",
        icon: "📕",
        badge: null
    },
    {
        id: 7,
        title: "The Release of the Spirit",
        author: "Watchman Nee",
        price: 13.00,
        category: "study",
        description: "Understanding the work of the Holy Spirit in the believer.",
        icon: "📗",
        badge: null
    },
    {
        id: 8,
        title: "Christ the Sum of All Spiritual Things",
        author: "Watchman Nee",
        price: 17.00,
        category: "new",
        description: "Christ as the center of all spiritual reality.",
        icon: "📘",
        badge: "New"
    }
];

const bookContent = {
    1: {
        title: "The Normal Christian Life",
        author: "Watchman Nee",
        chapters: [
            {
                title: "Chapter 1: The Blood of Christ",
                content: `The blood of the Lord Jesus is the basis of everything in our Christian life. It is the blood that makes us acceptable to God. Without the shedding of blood there is no remission of sins.

When we believe on the Lord Jesus, we are saved by His blood. The blood of Jesus Christ cleanses us from all sin. This is the foundation of our Christian life.

We need to understand the full meaning of the blood. It speaks of the life of Christ given for us, and it speaks of the death of Christ for our sins. Through His blood we have redemption, the forgiveness of sins.

The blood of Jesus is not only for the forgiveness of sins, but also for our daily walk with God. We need to apply the blood continually in our experience.`
            },
            {
                title: "Chapter 2: The Cross of Christ",
                content: `The cross of Christ is central to the Christian life. It is not just a historical event, but a present reality in the life of every believer.

On the cross, Christ dealt with sin, Satan, and the old creation. Through the cross, we have been crucified with Him. This is a great fact in our experience.

We need to see that the cross has not only saved us from the penalty of sin, but also from the power of sin. The cross is the way of deliverance from the self-life.

As we walk in the light of the cross, we experience the power of resurrection life. The cross leads to resurrection.`
            },
            {
                title: "Chapter 3: The Resurrection Life",
                content: `The resurrection of Christ is the source of the Christian life. We have been raised together with Christ, and we now live by His resurrection life.

This resurrection life is not something we try to live; it is something we receive by faith. It is Christ living in us.

As we walk in the Spirit, we experience the reality of resurrection life. This life is victorious over sin and death.

The resurrection life is the normal Christian life. It is what God intended for every believer.`
            }
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        hymnsData,
        eventsData,
        booksData,
        bookContent
    };
}