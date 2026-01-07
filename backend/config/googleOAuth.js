const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

// Check if Google OAuth credentials are provided
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

// Always register the Google strategy, but handle missing credentials gracefully
if (googleClientId && googleClientSecret && 
    googleClientId !== 'your_google_client_id_here' && 
    googleClientSecret !== 'your_google_client_secret_here') {
    
    // Real Google OAuth strategy
    const baseURL = process.env.BASE_URL || 'http://localhost:5000';
    passport.use(new GoogleStrategy({
        clientID: googleClientId,
        clientSecret: googleClientSecret,
        callbackURL: `${baseURL}/auth/google/callback`
    }, async (accessToken, refreshToken, profile, done) => {
        try {
            // Check if user already exists
            let user = await User.findOne({ googleId: profile.id });
            
            if (user) {
                return done(null, user);
            }
            
            // Create new user
            user = new User({
                googleId: profile.id,
                name: profile.displayName,
                email: profile.emails[0].value,
                avatar: profile.photos[0].value
            });
            
            await user.save();
            return done(null, user);
        } catch (error) {
            return done(error, null);
        }
    }));

    console.log('✅ Google OAuth configured successfully');
} else {
    // Fallback strategy that always fails gracefully
    passport.use(new GoogleStrategy({
        clientID: 'dummy',
        clientSecret: 'dummy',
        callbackURL: "http://localhost:5000/auth/google/callback"
    }, (accessToken, refreshToken, profile, done) => {
        return done(new Error('Google OAuth not configured'), null);
    }));

    console.warn('⚠️  Google OAuth credentials not configured. Google authentication will be disabled.');
    console.warn('📝 To enable Google OAuth:');
    console.warn('   1. Go to https://console.developers.google.com/');
    console.warn('   2. Create a new project or select existing one');
    console.warn('   3. Enable Google+ API');
    console.warn('   4. Create OAuth 2.0 credentials');
    console.warn('   5. Add to .env file: GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET');
}

// Passport serialize/deserialize user
passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

module.exports = passport;
