const express = require('express');
const passport = require('passport');
const { generateToken } = require('../utils/jwt');
const User = require('../models/User');
const { authenticateJWT } = require('../middlewares/auth');
const router = express.Router();

// Google OAuth login
router.get('/google', (req, res, next) => {
    const googleClientId = process.env.GOOGLE_CLIENT_ID;
    if (!googleClientId || googleClientId === 'your_google_client_id_here') {
        return res.status(503).json({ 
            error: 'Google OAuth not configured. Please set up Google OAuth credentials in .env file.' 
        });
    }
    
    passport.authenticate('google', { 
        scope: ['profile', 'email'],
        failureRedirect: '/login?error=oauth_failed' 
    })(req, res, next);
});

// Google OAuth callback
router.get('/google/callback', (req, res, next) => {
    const googleClientId = process.env.GOOGLE_CLIENT_ID;
    if (!googleClientId || googleClientId === 'your_google_client_id_here') {
        return res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_not_configured`);
    }
    
    passport.authenticate('google', { 
        failureRedirect: `${process.env.CLIENT_URL}/login?error=oauth_failed` 
    }, (err, user) => {
        if (err) {
            console.error('Google OAuth error:', err.message);
            return res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_failed`);
        }
        if (!user) {
            return res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_failed`);
        }
        // Generate JWT token
        const token = generateToken(user);
        
        // Successful authentication, redirect with token
        res.redirect(`${process.env.CLIENT_URL}/dashboard?token=${token}`);
    })(req, res, next);
});

// Logout
router.get('/logout', (req, res) => {
    req.logout((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.redirect(process.env.CLIENT_URL);
    });
});

// JWT Login route (alternative to Google OAuth)
router.post('/jwt/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user by email (you can add password validation here)
        const user = await User.findOne({ email });
        
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Generate JWT token
        const token = generateToken(user);
        
        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Demo login route (for testing without Google OAuth)
router.post('/demo/login', async (req, res) => {
    try {
        // Create or find demo user
        let user = await User.findOne({ email: 'demo@quicklearnedu.com' });
        
        if (!user) {
            user = new User({
                name: 'Demo User',
                email: 'demo@quicklearnedu.com',
                avatar: 'https://via.placeholder.com/150/667eea/ffffff?text=Demo'
            });
            await user.save();
        }
        
        // Generate JWT token
        const token = generateToken(user);
        
        res.json({
            message: 'Demo login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Verify JWT token
router.get('/jwt/verify', authenticateJWT, (req, res) => {
    res.json({
        valid: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            avatar: req.user.avatar
        }
    });
});

// Get current user (updated to support JWT)
router.get('/current_user', async (req, res) => {
    try {
        // Check for JWT token first
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            return authenticateJWT(req, res, () => {
                res.json(req.user);
            });
        }
        
        // Fall back to session authentication
        if (req.user) {
            res.json(req.user);
        } else {
            res.status(401).json({ error: 'Not authenticated' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Demo certificate route (for testing certificate display)
router.get('/demo/certificate', authenticateJWT, async (req, res) => {
    try {
        const user = req.user;
        
        // Create a demo certificate for testing
        const demoCertificate = {
            _id: 'demo-cert-' + Date.now(),
            issuedDate: new Date(),
            courseId: 'demo-course'
        };
        
        const demoCourse = {
            _id: 'demo-course',
            title: 'Demo Web Development Course',
            instructor: 'Demo Instructor',
            duration: 480,
            difficulty: 'Beginner'
        };
        
        res.json({
            certificate: demoCertificate,
            course: demoCourse,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
