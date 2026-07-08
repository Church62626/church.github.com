// ============================================
// Lord's Recovery Church - Auth Backend Server
// This server stores user data in a GitHub repo
// ============================================

const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const app = express();
const PORT = process.env.PORT || 3000;

// GitHub Configuration
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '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';
const OWNER = 'Church62626';
const REPO = 'church-data';
const FILE_PATH = 'users.json';
const BRANCH = 'main';

app.use(cors());
app.use(express.json());

// Helper: Get users.json from GitHub
async function getUsersFromGitHub() {
    const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`;
    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json'
        }
    });
    
    if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
    }
    
    const data = await response.json();
    const content = Buffer.from(data.content, 'base64').toString('utf-8');
    return { content: JSON.parse(content), sha: data.sha };
}

// Helper: Save users.json to GitHub
async function saveUsersToGitHub(users, sha) {
    const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`;
    const content = Buffer.from(JSON.stringify({ users }, null, 2)).toString('base64');
    
    const response = await fetch(url, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            message: 'Update users via API',
            content: content,
            sha: sha,
            branch: BRANCH
        })
    });
    
    if (!response.ok) {
        const err = await response.json();
        throw new Error(`GitHub API error: ${response.status} - ${err.message}`);
    }
    
    return true;
}

// ============================================
// API Routes
// ============================================

// POST /api/login - Login user
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password required' });
        }
        
        const { content } = await getUsersFromGitHub();
        const user = content.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            res.json({
                success: true,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Server error. Please try again.' });
    }
});

// POST /api/signup - Register new user
app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'All fields required' });
        }
        
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }
        
        const { content, sha } = await getUsersFromGitHub();
        
        // Check if email already exists
        if (content.users.some(u => u.email === email)) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }
        
        // Create new user
        const newUser = {
            id: content.users.length + 1,
            name,
            email,
            password,
            role: 'user',
            createdAt: new Date().toISOString().split('T')[0]
        };
        
        content.users.push(newUser);
        await saveUsersToGitHub(content.users, sha);
        
        res.json({
            success: true,
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ success: false, message: 'Server error. Please try again.' });
    }
});

// GET /api/users - Get all users (admin only)
app.get('/api/users', async (req, res) => {
    try {
        const { content } = await getUsersFromGitHub();
        // Don't send passwords
        const safeUsers = content.users.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role,
            createdAt: u.createdAt
        }));
        res.json({ success: true, users: safeUsers });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET / - Health check
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Lord\'s Recovery Church - Auth Server',
        version: '1.0.0'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Auth server running on port ${PORT}`);
    console.log(`📁 Using GitHub repo: ${OWNER}/${REPO}`);
    console.log(`🔗 Users file: ${FILE_PATH}`);
});

module.exports = app;