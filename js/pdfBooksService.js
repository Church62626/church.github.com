// ============================================
// PDF Books Service - Lord's Recovery Church
// ============================================

const PDFBooksService = {
    // Cache for PDF books
    pdfBooks: [],
    isInitialized: false,
    
    // Initialize and load all PDF books
    async init() {
        if (this.isInitialized) {
            return this.pdfBooks;
        }
        
        // Scan the Urdu books folder
        this.pdfBooks = await this.scanPDFBooks();
        
        this.isInitialized = true;
        console.log(`Loaded ${this.pdfBooks.length} PDF books from Urdu books folder`);
        return this.pdfBooks;
    },
    
    // Scan PDF books from folder structure
    async scanPDFBooks() {
        const books = [];
        
        // Book data based on the folder structure you provided
        const bookData = [
            {
                id: 'urdu_1000_1',
                title: '1000 Sister lessons 2022.10',
                titleUrdu: '1000 بہنوں کی سبق 2022.10',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'sisters',
                year: '2022',
                folder: '1000 Sister lessons 2022.10翻',
                description: 'Lessons for sisters in the church life'
            },
            {
                id: 'urdu_1000_2',
                title: '1000 The Crucial Truths in the Bible -10 Lessons (1-10) 2022.3',
                titleUrdu: '1000 بائبل کے اہم حقائق -10 سبق (1-10) 2022.3',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'study',
                year: '2022',
                folder: '1000 The Crucial Truths in the Bible -10 Lessons (1-10) 2022.3/',
                description: 'Ten crucial truths from the Bible'
            },
            {
                id: 'urdu_2010',
                title: '2010 The Renewing of the Mind 2023.8',
                titleUrdu: '2010 ذہن کا تجدید 2023.8',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2023',
                folder: '2010 The Renewing of the Mind 2023.8翻/',
                description: 'How to renew your mind according to the Word'
            },
            {
                id: 'urdu_2041',
                title: '2041 Twelve Baskets 2022.7',
                titleUrdu: '2041 بارہ ٹوکریاں 2022.7',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'study',
                year: '2022',
                folder: '2041 Tweleve baskets 2022.7翻/',
                description: 'Lessons from the miracle of the loaves and fishes'
            },
            {
                id: 'urdu_2050',
                title: '2050 Lessons on Prayer 2022.6',
                titleUrdu: '2050 دعا کے سبق 2022.6',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'prayer',
                year: '2022',
                folder: '2050 Lessons on Prayer  2022.6翻/',
                description: 'Learning to pray effectively'
            },
            {
                id: 'urdu_2087',
                title: '2087 Man and Two Trees 2023.8',
                titleUrdu: '2087 انسان اور دو درخت 2023.8',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'study',
                year: '2023',
                folder: '2087 Man and Two Trees  2023.8翻/',
                description: 'Understanding the tree of life and tree of knowledge'
            },
            {
                id: 'urdu_2166',
                title: '2166 Our Urgent Need - Spirit and Life 2023.9',
                titleUrdu: '2166 ہمارا فوری ضرورت - روح اور زندگی 2023.9',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2023',
                folder: '2166 Our Urgent Need- Spirit and Life 2023.9翻/',
                description: 'The urgent need for spirit and life'
            },
            {
                id: 'urdu_2186',
                title: '2186 Brief Presentation of the Lord\'s Recovery 2021.10',
                titleUrdu: '2186 رب کی بحالی کا مختصر تعارف 2021.10',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'doctrine',
                year: '2021',
                folder: '2186 Brief presentation of the Lord\'s recovery 2021.10翻/',
                description: 'A brief overview of the Lord\'s Recovery'
            },
            {
                id: 'urdu_2221',
                title: '2221 Autobiography of a Person in the Spirit 2022.2',
                titleUrdu: '2221 روح میں شخص کی خودکتابی 2022.2',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2022',
                folder: '2221 Autobiography of a Person in the Spirit  2022.2翻/',
                description: 'Living a life in the spirit'
            },
            {
                id: 'urdu_2222',
                title: '2222 The Living and Practical Way to Enjoy Christ 2023.3',
                titleUrdu: '2222 مسیح سے لطف اندوز ہونے کا زندہ عملی راستہ 2023.3',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2023',
                folder: '2222 The Living and Practical Way to Enjoy Christ  2023.3翻/',
                description: 'Practical ways to enjoy Christ daily'
            },
            {
                id: 'urdu_2245',
                title: '2245 Rising Up to Preach the Gospel 2023.3',
                titleUrdu: '2245 انجیل کھولنے کے لیے اٹھیں 2023.3',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'gospel',
                year: '2023',
                folder: '2245 Rising Up to Preach the Gospel  2023.3翻/',
                description: 'Rising up to preach the gospel'
            },
            {
                id: 'urdu_2257',
                title: '2257 Love Not the World 2021.10',
                titleUrdu: '2257 دنیا سے محبت نہ کرو 2021.10',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2021',
                folder: '2257 Love Not the World 2021.10翻/',
                description: 'Not loving the world but loving the Lord'
            },
            {
                id: 'urdu_2293',
                title: '2293 The Proper Sister 2022.10',
                titleUrdu: '2293 مناسب بہن 2022.10',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'sisters',
                year: '2022',
                folder: '2293 The Proper Sister  2022.10/',
                description: 'The proper role of sisters in the church'
            },
            {
                id: 'urdu_2303',
                title: '2303 Loving God 2022.1',
                titleUrdu: '2303 خُدا سے محبت کرنا 2022.1',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2022',
                folder: '2303 Loving God 2022.1翻/',
                description: 'Learning to love God with all our heart'
            },
            {
                id: 'urdu_3001',
                title: '3001 The Spirit and Service in Spirit 2022.5',
                titleUrdu: '3001 روح اور روح میں خدمت 2022.5',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'service',
                year: '2022',
                folder: '3001 The Spirit and Service in Spirit 2022.5翻/',
                description: 'Serving God in the spirit'
            },
            {
                id: 'urdu_3011',
                title: '3011 The Character of the Lord\'s Worker',
                titleUrdu: '3011 رب کے کارگر کا شخصیت',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'service',
                year: '2022',
                folder: '3011 The Character of the Lord\'s Worker/',
                description: 'The character required for the Lord\'s workers'
            },
            {
                id: 'urdu_3081',
                title: '3081-1 The Vision and Definite Steps for the Practice of the New Way 2023.2',
                titleUrdu: '3081-1 نئے طریقے کی عمل کے لیے رویہ اور واضح اقدامات 2023.2',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'practice',
                year: '2023',
                folder: '3081-1 The Vision and Definite Steps for the Practice of the New Way  2023.2翻/',
                description: 'Vision and steps for the new way of practice'
            },
            {
                id: 'urdu_3090',
                title: '3090-1 Bearing Remaining Fruit',
                titleUrdu: '3090-1 باقی پھل اگانا',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'fruitfulness',
                year: '2022',
                folder: '3090-1 Bearing Remaining Fruit/',
                description: 'Bearing fruit that remains for the Lord'
            },
            {
                id: 'urdu_3091',
                title: '3091 Basic Principles for the Practice of the Church Life 2022.8',
                titleUrdu: '3091 کلیسیا کی زندگی کی عمل کے لیے بنیادی اصول 2022.8',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'church_life',
                year: '2022',
                folder: '3091 Basic Principles for the Practice of the Church Life  2022.8翻/',
                description: 'Basic principles for church life practice'
            },
            {
                id: 'urdu_3095',
                title: '3095 The History and Revelation of the Lord\'s Recovery 2022.5',
                titleUrdu: '3095 رب کی بحالی کی تاریخ اور وہی 2022.5',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'doctrine',
                year: '2022',
                folder: '3095 The History and Revelation of the Lord\'s Recovery 2022.5翻/',
                description: 'History and revelation of the Lord\'s Recovery'
            },
            {
                id: 'urdu_3110',
                title: '3110 Prophesying to Build up the Church 2021.12',
                titleUrdu: '3110 کلیسیا کی تعمیر کے لیے نبوت 2021.12',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'church_life',
                year: '2021',
                folder: '3110 Prophesying to Build up the Church 2021.12翻/',
                description: 'Prophesying for the building up of the church'
            },
            {
                id: 'urdu_3111',
                title: '3111 Vision in this Age 2023.2',
                titleUrdu: '3111 اس دور میں رویہ 2023.2',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'vision',
                year: '2023',
                folder: '3111 Vison in this age 2023,2翻/',
                description: 'Vision for the church in this age'
            },
            {
                id: 'urdu_3118',
                title: '3118 Serving in the Spirit 2022.7',
                titleUrdu: '3118 روح میں خدمت کرنا 2022.7',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'service',
                year: '2022',
                folder: '3118 Serving in the Spirit 2022.7翻/',
                description: 'Serving the Lord in the spirit'
            },
            {
                id: 'urdu_3124',
                title: '3124 The Administration of the Church and the Ministry of the Word 2022.8',
                titleUrdu: '3124 کلیسیا کے انتظام اور کلام کی خدمت 2022.8',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'church_life',
                year: '2022',
                folder: '3124 The Administration of the Church and the Ministry of the Word  2022.8翻/',
                description: 'Church administration and ministry of the Word'
            },
            {
                id: 'urdu_3142',
                title: '3142 The Motive, Coordination, and Function of the Lord\'s Serving Ones 2022.6',
                titleUrdu: '3142 رب کے کارگروں کا مقصد، ہم آہنگی، اور کام 2022.6',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'service',
                year: '2022',
                folder: '3142 The Motive, Coordination, and Function of the Lord\'s Serving Ones  2022.6翻/',
                description: 'Motive, coordination, and function of the Lord\'s serving ones'
            },
            {
                id: 'urdu_3145',
                title: '3145 The Sufficiency, Pursuit, and Learning of the Lord\'s Serving Ones 2022.6',
                titleUrdu: '3145 رب کے کارگروں کی کفایت، تعاقب، اور سیکھنا 2022.6',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'service',
                year: '2022',
                folder: '3145 The Sufficiency, Pursuit, and Learning of the Lord\'s Serving Ones 2022.6翻/',
                description: 'Sufficiency, pursuit, and learning for the Lord\'s serving ones'
            },
            {
                id: 'urdu_3151',
                title: '3151 The Exercise of the Spirit and the Building of God 2023.7',
                titleUrdu: '3151 روح کی مشق اور خُدا کی تعمیر 2023.7',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2023',
                folder: '3151 The Exercise of the Spirit and the building of God 2023.7翻/',
                description: 'Exercise of the spirit and God\'s building'
            },
            {
                id: 'urdu_3154',
                title: '3154 The Vision, Ministry, and Leading of the Lord\'s Serving Ones 2022.5',
                titleUrdu: '3154 رب کے کارگروں کا رویہ، خدمت، اور رہنمائی 2022.5',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'service',
                year: '2022',
                folder: '3154 The Vision, Ministry, and Leading of the Lord\'s Serving Ones 2022.5翻/',
                description: 'Vision, ministry, and leading of the Lord\'s serving ones'
            },
            {
                id: 'urdu_4013',
                title: '4013 Life-Study of Genesis 2022.7',
                titleUrdu: '4013 پیدائش کی زندگی کا مطالعہ 2022.7',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'bible_study',
                year: '2022',
                folder: '4013 Life-Study of Genesis 2022.7翻/',
                description: 'Life-study of the book of Genesis'
            },
            {
                id: 'urdu_4204',
                title: '4204 Morning Revival for New Believers 2023.3',
                titleUrdu: '4204 نئے ایمانداروں کے لیے صبح کی بیداری 2023.3',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'new_believers',
                year: '2023',
                folder: '4204 Morning Revival for New Believers 2023.3翻/',
                description: 'Morning revival material for new believers'
            },
            {
                id: 'urdu_5163_1',
                title: '5163-3-01 Basic Principles of the Experience of Life 2022.8',
                titleUrdu: '5163-3-01 زندگی کے تجربے کے بنیادی اصول 2022.8',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2022',
                folder: '5163-3-01 Basice Principles of the Experience of Life 2022.8翻/',
                description: 'Basic principles for experiencing life'
            },
            {
                id: 'urdu_5163_2',
                title: '5163-4-04 The Exercise of Our Spirit for the Release of the Spirit 2023.6',
                titleUrdu: '5163-4-04 روح کے جاری ہونے کے لیے ہمارے روح کی مشق 2023.6',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'spiritual_growth',
                year: '2023',
                folder: '5163-4-04 The Exercise of Our Spirit for the Release of the Spirit 2023.6翻/',
                description: 'Exercising our spirit to release the spirit'
            },
            {
                id: 'urdu_9999',
                title: '9999 Song of Songs',
                titleUrdu: '9999 غزلہ of Songs',
                author: 'Ministry of the Lord\'s Recovery',
                category: 'bible_study',
                year: '2022',
                folder: '9999 Song of Songs/',
                description: 'Study of the Song of Songs'
            }
        ];
        
        // Add PDF path to each book
        bookData.forEach(book => {
            books.push({
                ...book,
                type: 'pdf',
                pdfPath: `Urdu books/${book.folder}`,
                icon: '📕',
                badge: 'Urdu',
                price: 0,
                language: 'urdu'
            });
        });
        
        return books;
    },
    
    // Get all PDF books
    getAllPDFBooks() {
        if (this.pdfBooks.length === 0) {
            this.init();
        }
        return this.pdfBooks;
    },
    
    // Get PDF book by ID
    getPDFBookById(id) {
        return this.pdfBooks.find(book => book.id === id);
    },
    
    // Get PDF books by category
    getPDFBooksByCategory(category) {
        if (category === 'all') {
            return this.getAllPDFBooks();
        }
        return this.pdfBooks.filter(book => book.category === category);
    },
    
    // Search PDF books
    searchPDFBooks(query) {
        const searchTerm = query.toLowerCase().trim();
        if (!searchTerm) {
            return this.getAllPDFBooks();
        }
        
        return this.pdfBooks.filter(book => {
            const titleMatch = book.title.toLowerCase().includes(searchTerm);
            const titleUrduMatch = book.titleUrdu.includes(searchTerm);
            const authorMatch = book.author.toLowerCase().includes(searchTerm);
            const descriptionMatch = book.description.toLowerCase().includes(searchTerm);
            const categoryMatch = book.category.toLowerCase().includes(searchTerm);
            
            return titleMatch || titleUrduMatch || authorMatch || descriptionMatch || categoryMatch;
        });
    },
    
    // Get all categories
    getCategories() {
        const categories = [...new Set(this.pdfBooks.map(book => book.category))];
        return categories;
    }
};

// Initialize PDF Books Service when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    PDFBooksService.init();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PDFBooksService };
}