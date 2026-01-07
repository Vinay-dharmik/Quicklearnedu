import React, { useState, useEffect } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Grid,
    Card,
    CardContent,
    CardMedia,
    CardActions,
    Button,
    Avatar,
    Box,
    Chip,
    CircularProgress,
    Alert
} from '@mui/material';
import {
    Logout as LogoutIcon,
    PlayArrow as PlayIcon,
    Add as AddIcon,
    School as SchoolIcon,
    Timer as TimerIcon
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../api';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [courses, setCourses] = useState([]);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCourses();
        fetchEnrolledCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
            setError('Failed to fetch courses');
        } finally {
            setLoading(false);
        }
    };

    const fetchEnrolledCourses = async () => {
        try {
            const response = await api.get('/courses/user/enrolled');
            setEnrolledCourses(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching enrolled courses:', error);
            setError('Failed to fetch enrolled courses');
            setLoading(false);
        }
    };

    const handleEnroll = async (courseId) => {
        try {
            await api.post(`/courses/${courseId}/enroll`);
            fetchEnrolledCourses();
            // Show success message
        } catch (error) {
            console.error('Error enrolling in course:', error);
            setError('Failed to enroll in course');
        }
    };

    const handleLogout = () => {
        logout();
    };

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="100vh"
                flexDirection="column"
            >
                <CircularProgress size={60} />
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Loading your dashboard...
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
            {/* Header */}
            <AppBar position="static" sx={{ background: 'linear-gradient(45deg, #667eea, #764ba2)' }}>
                <Toolbar>
                    <SchoolIcon sx={{ mr: 2 }} />
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        QuickLearnEdu Dashboard
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Button
                            color="inherit"
                            variant="outlined"
                            href="/demo-certificate"
                            sx={{ 
                                borderColor: 'rgba(255,255,255,0.5)',
                                '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255,255,255,0.1)' }
                            }}
                        >
                            View Demo Certificate
                        </Button>
                        <Avatar src={user?.avatar} alt={user?.name} />
                        <Typography variant="body1">{user?.name}</Typography>
                        <Button
                            color="inherit"
                            startIcon={<LogoutIcon />}
                            onClick={handleLogout}
                        >
                            Logout
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>

            {error && (
                <Alert severity="error" sx={{ m: 2 }}>
                    {error}
                </Alert>
            )}

            <Container maxWidth="lg" sx={{ py: 4 }}>
                {/* My Courses Section */}
                <Typography
                    variant="h4"
                    component="h2"
                    gutterBottom
                    sx={{
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '3px solid #667eea',
                        paddingBottom: 1,
                        marginBottom: 3
                    }}
                >
                    My Courses
                </Typography>

                <Grid container spacing={3} sx={{ mb: 6 }}>
                    {enrolledCourses.length === 0 ? (
                        <Grid item xs={12}>
                            <Card sx={{ textAlign: 'center', py: 4 }}>
                                <CardContent>
                                    <SchoolIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                                    <Typography variant="h6" color="text.secondary">
                                        No enrolled courses yet
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Browse available courses below to get started!
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ) : (
                        enrolledCourses.map(course => (
                            <Grid item xs={12} md={6} lg={4} key={course._id}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        transition: 'transform 0.2s ease-in-out',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            boxShadow: 3
                                        }
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="140"
                                        image={course.thumbnail || 'https://via.placeholder.com/300x140?text=Course+Thumbnail'}
                                        alt={course.title}
                                    />
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography variant="h6" component="h3" gutterBottom>
                                            {course.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2, lineHeight: 1.6 }}
                                        >
                                            {course.description}
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                            <Chip
                                                label={course.difficulty}
                                                size="small"
                                                color="primary"
                                                variant="outlined"
                                            />
                                            <Chip
                                                icon={<TimerIcon />}
                                                label={`${course.duration} min`}
                                                size="small"
                                                variant="outlined"
                                            />
                                        </Box>
                                    </CardContent>
                                    <CardActions>
                                        <Button
                                            size="large"
                                            variant="contained"
                                            startIcon={<PlayIcon />}
                                            fullWidth
                                            sx={{
                                                background: 'linear-gradient(45deg, #4caf50, #45a049)',
                                                '&:hover': {
                                                    background: 'linear-gradient(45deg, #45a049, #3d8b40)'
                                                }
                                            }}
                                        >
                                            Continue Learning
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))
                    )}
                </Grid>

                {/* Available Courses Section */}
                <Typography
                    variant="h4"
                    component="h2"
                    gutterBottom
                    sx={{
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '3px solid #667eea',
                        paddingBottom: 1,
                        marginBottom: 3
                    }}
                >
                    Available Courses
                </Typography>

                <Grid container spacing={3}>
                    {courses
                        .filter(course =>
                            !enrolledCourses.some(enrolled => enrolled._id === course._id)
                        )
                        .map(course => (
                            <Grid item xs={12} md={6} lg={4} key={course._id}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        transition: 'transform 0.2s ease-in-out',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            boxShadow: 3
                                        }
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="140"
                                        image={course.thumbnail || 'https://via.placeholder.com/300x140?text=Course+Thumbnail'}
                                        alt={course.title}
                                    />
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography variant="h6" component="h3" gutterBottom>
                                            {course.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2, lineHeight: 1.6 }}
                                        >
                                            {course.description}
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                                            <Chip
                                                label={course.difficulty}
                                                size="small"
                                                color="primary"
                                                variant="outlined"
                                            />
                                            <Chip
                                                icon={<TimerIcon />}
                                                label={`${course.duration} min`}
                                                size="small"
                                                variant="outlined"
                                            />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            Instructor: {course.instructor}
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button
                                            size="large"
                                            variant="contained"
                                            startIcon={<AddIcon />}
                                            onClick={() => handleEnroll(course._id)}
                                            fullWidth
                                            sx={{
                                                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                                                '&:hover': {
                                                    background: 'linear-gradient(45deg, #5a6fd8, #6a4190)'
                                                }
                                            }}
                                        >
                                            Enroll Now
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))
                    }
                </Grid>
            </Container>
        </Box>
    );
};

export default Dashboard;
