const express = require('express');
const cors = require('cors');

const app = express();

// IMPORTANT: This allows your React frontend to talk to the backend
app.use(cors({
    origin: 'http://localhost:5173',  // Your React app's address
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

// This allows the server to read JSON data from requests
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Agency API is running!' });
});

// Get all projects
app.get('/api/projects', (req, res) => {
    const projects = [
        { id: 1, title: 'E-commerce Website', category: 'Web Development', description: 'Full-featured online store' },
        { id: 2, title: 'Mobile App Design', category: 'UI/UX', description: 'Beautiful mobile interface' },
        { id: 3, title: 'Brand Identity', category: 'Branding', description: 'Complete brand package' }
    ];
    res.json(projects);
});

// Handle contact form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    console.log('=== NEW CONTACT MESSAGE ===');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    console.log('===========================');
    
    // Send success response
    res.json({ 
        success: true, 
        message: 'Thanks for contacting us! We will reply soon.' 
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Accepting requests from: http://localhost:5173`);
});