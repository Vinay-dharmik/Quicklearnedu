import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    Card,
    CardContent,
    Avatar,
    Divider,
    CircularProgress
} from '@mui/material';
import {
    Download as DownloadIcon,
    Share as ShareIcon,
    EmojiEvents as TrophyIcon,
    School as SchoolIcon
} from '@mui/icons-material';
import { api } from '../api';

const Certificate = ({ demo = false }) => {
    const { userId, courseId } = useParams();
    const [certificate, setCertificate] = useState(null);
    const [course, setCourse] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchCertificateData = useCallback(async () => {
        try {
            if (demo) {
                // Use demo data
                setUser({
                    _id: 'demo-user',
                    name: 'Demo User',
                    email: 'demo@quicklearnedu.com',
                    avatar: 'https://via.placeholder.com/150/667eea/ffffff?text=Demo'
                });
                setCourse({
                    _id: 'demo-course',
                    title: 'Demo Web Development Course',
                    instructor: 'Demo Instructor',
                    duration: 480,
                    difficulty: 'Beginner'
                });
                setCertificate({
                    _id: 'demo-cert-' + Date.now(),
                    issuedDate: new Date(),
                    courseId: 'demo-course'
                });
                setLoading(false);
                return;
            }

            // Fetch user data
            const userResponse = await api.get('/auth/current_user');
            setUser(userResponse.data);

            // Fetch course data
            const courseResponse = await api.get(`/api/courses/${courseId}`);
            setCourse(courseResponse.data);

            // Find certificate in user's certificates
            const userCertificate = userResponse.data.certificates.find(
                cert => cert.courseId === courseId
            );
            setCertificate(userCertificate);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching certificate data:', error);
            setLoading(false);
        }
    }, [courseId, demo]);

    useEffect(() => {
        fetchCertificateData();
    }, [fetchCertificateData]);

    const handleDownload = useCallback(() => {
        // In a real application, you would generate a PDF here
        window.print();
    }, []);

    const handleShare = useCallback(() => {
        if (navigator.share && user && course) {
            navigator.share({
                title: `${user.name} completed ${course.title}`,
                text: `I just completed the ${course.title} course on QuickLearnEdu!`,
                url: window.location.href
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href);
            alert('Certificate link copied to clipboard!');
        }
    }, [user, course]);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <Box textAlign="center">
                    <CircularProgress size={60} />
                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Loading certificate...
                    </Typography>
                </Box>
            </Box>
        );
    }

    if (!certificate || !course || !user) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <Typography variant="h6" color="error">
                    Certificate not found
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
            <Container maxWidth="md">
                {/* Certificate Card */}
                <Paper
                    elevation={10}
                    sx={{
                        p: 6,
                        mb: 4,
                        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                        border: '8px solid',
                        borderImage: 'linear-gradient(45deg, #667eea, #764ba2) 1',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Decorative Elements */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: -50,
                            right: -50,
                            width: 200,
                            height: 200,
                            background: 'linear-gradient(45deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
                            borderRadius: '50%'
                        }}
                    />
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: -50,
                            left: -50,
                            width: 150,
                            height: 150,
                            background: 'linear-gradient(45deg, rgba(118, 75, 162, 0.1), rgba(102, 126, 234, 0.1))',
                            borderRadius: '50%'
                        }}
                    />

                    {/* Header */}
                    <Box textAlign="center" sx={{ mb: 4, position: 'relative', zIndex: 1 }}>
                        <Avatar
                            sx={{
                                width: 80,
                                height: 80,
                                margin: '0 auto 20px',
                                background: 'linear-gradient(45deg, #667eea, #764ba2)'
                            }}
                        >
                            <TrophyIcon sx={{ fontSize: 40 }} />
                        </Avatar>
                        
                        <Typography
                            variant="h3"
                            component="h1"
                            sx={{
                                fontWeight: 'bold',
                                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                mb: 1
                            }}
                        >
                            Certificate of Completion
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                            <SchoolIcon color="primary" />
                            <Typography variant="h6" color="primary" fontWeight="bold">
                                QuickLearnEdu
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Certificate Body */}
                    <Box textAlign="center" sx={{ position: 'relative', zIndex: 1 }}>
                        <Typography variant="h6" color="text.secondary" paragraph>
                            This is to certify that
                        </Typography>
                        
                        <Typography
                            variant="h2"
                            component="h2"
                            sx={{
                                fontWeight: 'bold',
                                color: '#333',
                                my: 3,
                                fontFamily: 'serif'
                            }}
                        >
                            {user.name}
                        </Typography>
                        
                        <Typography variant="h6" color="text.secondary" paragraph>
                            has successfully completed the course
                        </Typography>
                        
                        <Typography
                            variant="h4"
                            component="h3"
                            sx={{
                                fontWeight: 'bold',
                                color: 'primary.main',
                                my: 3
                            }}
                        >
                            {course.title}
                        </Typography>
                        
                        {/* Course Details */}
                        <Card sx={{ mt: 4, bgcolor: 'rgba(102, 126, 234, 0.05)' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 2 }}>
                                    <Box textAlign="center">
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Instructor
                                        </Typography>
                                        <Typography variant="body1" fontWeight="bold">
                                            {course.instructor}
                                        </Typography>
                                    </Box>
                                    <Box textAlign="center">
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Duration
                                        </Typography>
                                        <Typography variant="body1" fontWeight="bold">
                                            {course.duration} minutes
                                        </Typography>
                                    </Box>
                                    <Box textAlign="center">
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Difficulty
                                        </Typography>
                                        <Typography variant="body1" fontWeight="bold">
                                            {course.difficulty}
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                        
                        {/* Footer */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', mt: 6 }}>
                            <Box textAlign="center">
                                <Typography variant="subtitle2" color="text.secondary">
                                    Date of Completion
                                </Typography>
                                <Typography variant="h6" fontWeight="bold">
                                    {new Date(certificate.issuedDate).toLocaleDateString()}
                                </Typography>
                            </Box>
                            
                            <Box textAlign="center">
                                <Box
                                    sx={{
                                        width: 200,
                                        height: 2,
                                        bgcolor: 'text.secondary',
                                        mb: 1,
                                        mx: 'auto'
                                    }}
                                />
                                <Typography variant="body2" color="text.secondary">
                                    QuickLearnEdu Team
                                </Typography>
                            </Box>
                        </Box>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: 'block', mt: 4, fontFamily: 'monospace' }}
                        >
                            Certificate ID: QLE-{certificate._id || Date.now()}
                        </Typography>
                    </Box>
                </Paper>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<DownloadIcon />}
                        onClick={handleDownload}
                        sx={{
                            background: 'linear-gradient(45deg, #4caf50, #45a049)',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #45a049, #3d8b40)'
                            }
                        }}
                    >
                        Download Certificate
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        startIcon={<ShareIcon />}
                        onClick={handleShare}
                        sx={{
                            borderColor: '#667eea',
                            color: '#667eea',
                            '&:hover': {
                                borderColor: '#5a6fd8',
                                background: 'rgba(102, 126, 234, 0.1)'
                            }
                        }}
                    >
                        Share Certificate
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default Certificate;
