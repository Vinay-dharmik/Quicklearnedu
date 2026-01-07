import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Container, 
    Paper, 
    Typography, 
    Button, 
    Box,
    Avatar,
    Alert,
    Divider
} from '@mui/material';
import { 
    Google as GoogleIcon, 
    School as SchoolIcon,
    PlayArrow as DemoIcon
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../api';

const Login = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        // Clear any previous errors when component mounts
        setError(null);
        
        // Check for OAuth errors in URL params
        const urlParams = new URLSearchParams(window.location.search);
        const errorParam = urlParams.get('error');
        
        if (errorParam) {
            switch (errorParam) {
                case 'oauth_not_configured':
                    setError('Google OAuth is not configured. Please use the demo account or contact support.');
                    break;
                case 'oauth_failed':
                    setError('Google authentication failed. Please try again or use the demo account.');
                    break;
                default:
                    setError('An error occurred during login. Please try again.');
            }
            // Clear the error param from URL
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, []);

    const handleGoogleLogin = () => {
        setError(null);
        try {
            window.location.href = 'http://localhost:5000/auth/google';
        } catch (error) {
            setError('Failed to redirect to Google. Please try again.');
        }
    };

    const handleDemoLogin = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.post('/auth/demo/login');
            const { token, user } = response.data;
            login(token, user);
            // Use navigate instead of window.location for smoother transition
            navigate('/dashboard', { replace: true });
        } catch (error) {
            setError('Demo login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 2
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={10}
                    sx={{
                        padding: 6,
                        textAlign: 'center',
                        borderRadius: 3,
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)'
                    }}
                >
                    <Avatar
                        sx={{
                            width: 80,
                            height: 80,
                            margin: '0 auto 20px',
                            background: 'linear-gradient(45deg, #667eea, #764ba2)'
                        }}
                    >
                        <SchoolIcon sx={{ fontSize: 40 }} />
                    </Avatar>
                    
                    <Typography 
                        variant="h3" 
                        component="h1" 
                        gutterBottom
                        sx={{
                            fontWeight: 'bold',
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: 2
                        }}
                    >
                        QuickLearnEdu
                    </Typography>
                    
                    <Typography 
                        variant="h6" 
                        color="text.secondary" 
                        paragraph
                        sx={{ marginBottom: 4 }}
                    >
                        Start your learning journey today!
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {error}
                        </Alert>
                    )}
                    
                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<GoogleIcon />}
                        onClick={handleGoogleLogin}
                        sx={{
                            padding: '15px 30px',
                            fontSize: '1.1rem',
                            borderRadius: 2,
                            background: 'linear-gradient(45deg, #4285f4, #34a853)',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #3367d6, #2e7d32)',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
                            },
                            transition: 'all 0.3s ease',
                            mb: 2
                        }}
                        fullWidth
                    >
                        Sign in with Google
                    </Button>

                    <Divider sx={{ my: 3 }}>
                        <Typography variant="body2" color="text.secondary">
                            OR
                        </Typography>
                    </Divider>

                    <Button
                        variant="outlined"
                        size="large"
                        startIcon={<DemoIcon />}
                        onClick={handleDemoLogin}
                        disabled={loading}
                        sx={{
                            padding: '15px 30px',
                            fontSize: '1.1rem',
                            borderRadius: 2,
                            borderColor: '#667eea',
                            color: '#667eea',
                            '&:hover': {
                                borderColor: '#5a6fd8',
                                background: 'rgba(102, 126, 234, 0.1)',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
                            },
                            transition: 'all 0.3s ease'
                        }}
                        fullWidth
                    >
                        {loading ? 'Signing in...' : 'Try Demo Account'}
                    </Button>
                    
                    <Box sx={{ marginTop: 4 }}>
                        <Typography variant="body2" color="text.secondary">
                            Join thousands of learners worldwide
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                            Use demo account to explore the platform
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;
