// Test Google OAuth Configuration
require('dotenv').config();

console.log('Testing Google OAuth Configuration...');
console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? 'Set' : 'Not set');
console.log('GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? 'Set' : 'Not set');

try {
    const passport = require('./config/googleOAuth');
    console.log('✅ Google OAuth configuration loaded successfully');
    
    // Test if the strategy is registered
    const strategies = passport._strategies;
    if (strategies && strategies.google) {
        console.log('✅ Google strategy is registered');
    } else {
        console.log('❌ Google strategy is NOT registered');
    }
} catch (error) {
    console.error('❌ Error loading Google OAuth configuration:', error.message);
}
