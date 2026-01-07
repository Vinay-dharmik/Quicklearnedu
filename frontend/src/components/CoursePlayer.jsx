import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
    Box,
    Container,
    Paper,
    Typography,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    ListItemIcon,
    Button,
    LinearProgress,
    Chip,
    Card,
    CardContent
} from '@mui/material';
import {
    PlayArrow as PlayIcon,
    CheckCircle as CheckIcon,
    NavigateBefore as PrevIcon,
    NavigateNext as NextIcon,
    EmojiEvents as TrophyIcon
} from '@mui/icons-material';
import YouTube from 'react-youtube';
import { api } from '../api';

const CoursePlayer = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [currentLesson, setCurrentLesson] = useState(0);
    const [completedLessons, setCompletedLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCourse = useCallback(async () => {
        try {
            const response = await api.get(`/courses/${courseId}`);
            setCourse(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching course:', error);
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchCourse();
    }, [fetchCourse]);

    const extractYouTubeVideoId = useCallback((url) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url?.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }, []);

    // Memoized values - must be before early returns
    const lesson = useMemo(() => {
        return course?.lessons?.[currentLesson];
    }, [course, currentLesson]);

    const videoId = useMemo(() => {
        return lesson ? extractYouTubeVideoId(lesson.videoUrl) : null;
    }, [lesson, extractYouTubeVideoId]);

    const handleLessonComplete = useCallback(() => {
        const newCompleted = [...completedLessons];
        if (!newCompleted.includes(currentLesson)) {
            newCompleted.push(currentLesson);
            setCompletedLessons(newCompleted);
        }

        if (currentLesson < course.lessons.length - 1) {
            setCurrentLesson(currentLesson + 1);
        } else {
            handleCourseComplete();
        }
    }, [completedLessons, currentLesson, course]);

    const handleCourseComplete = useCallback(async () => {
        try {
            const response = await api.post(`/courses/${courseId}/complete`);
            alert('🎉 Congratulations! Course completed. Certificate generated!');
        } catch (error) {
            console.error('Error completing course:', error);
        }
    }, [courseId]);

    const getProgress = useCallback(() => {
        if (!course || !course.lessons) return 0;
        return (completedLessons.length / course.lessons.length) * 100;
    }, [completedLessons.length, course]);

    const youtubeOpts = useMemo(() => ({
        height: '400',
        width: '100%',
        playerVars: {
            autoplay: 0,
            controls: 1,
            modestbranding: 1,
            rel: 0
        }
    }), []);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <Typography variant="h6">Loading course...</Typography>
            </Box>
        );
    }

    if (!course) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <Typography variant="h6" color="error">Course not found</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
            <Container maxWidth="xl" sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', gap: 3, height: 'calc(100vh - 100px)' }}>
                    {/* Sidebar */}
                    <Paper sx={{ width: 350, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        {/* Course Header */}
                        <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
                            <Typography variant="h6" gutterBottom>
                                {course.title}
                            </Typography>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2">
                                    Progress: {Math.round(getProgress())}%
                                </Typography>
                                <LinearProgress
                                    variant="determinate"
                                    value={getProgress()}
                                    sx={{ mt: 1, bgcolor: 'rgba(255,255,255,0.3)' }}
                                />
                            </Box>
                            <Typography variant="body2">
                                {completedLessons.length} of {course.lessons.length} lessons completed
                            </Typography>
                        </Box>

                        {/* Lessons List */}
                        <List sx={{ flexGrow: 1, overflow: 'auto', p: 0 }}>
                            {course.lessons.map((lessonItem, index) => (
                                <ListItem key={index} disablePadding>
                                    <ListItemButton
                                        selected={index === currentLesson}
                                        onClick={() => setCurrentLesson(index)}
                                        sx={{
                                            borderLeft: index === currentLesson ? '4px solid' : '4px solid transparent',
                                            borderColor: 'primary.main'
                                        }}
                                    >
                                        <ListItemIcon>
                                            {completedLessons.includes(index) ? (
                                                <CheckIcon color="success" />
                                            ) : (
                                                <PlayIcon color="primary" />
                                            )}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Typography variant="body2" noWrap>
                                                    {index + 1}. {lessonItem.title}
                                                </Typography>
                                            }
                                            secondary={`${lessonItem.duration} min`}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Paper>

                    {/* Main Content */}
                    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        {/* Lesson Header */}
                        <Paper sx={{ p: 3, mb: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h4" component="h1">
                                    {lesson.title}
                                </Typography>
                                <Chip
                                    label={`Lesson ${currentLesson + 1} of ${course.lessons.length}`}
                                    color="primary"
                                    variant="outlined"
                                />
                            </Box>
                        </Paper>

                        {/* Video Section */}
                        <Paper sx={{ p: 3, mb: 2 }}>
                            {videoId ? (
                                <YouTube
                                    videoId={videoId}
                                    opts={youtubeOpts}
                                    onEnd={() => {
                                        // Auto-mark as completed when video ends
                                        const newCompleted = [...completedLessons];
                                        if (!newCompleted.includes(currentLesson)) {
                                            newCompleted.push(currentLesson);
                                            setCompletedLessons(newCompleted);
                                        }
                                    }}
                                />
                            ) : lesson.videoUrl ? (
                                <video
                                    controls
                                    width="100%"
                                    height="400"
                                    src={lesson.videoUrl}
                                    style={{ borderRadius: '8px' }}
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <Card sx={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CardContent sx={{ textAlign: 'center' }}>
                                        <PlayIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                                        <Typography variant="h6" color="text.secondary">
                                            No video available for this lesson
                                        </Typography>
                                    </CardContent>
                                </Card>
                            )}
                        </Paper>

                        {/* Lesson Content */}
                        <Paper sx={{ p: 3, flexGrow: 1, overflow: 'auto' }}>
                            <Typography variant="h6" gutterBottom>
                                Lesson Content
                            </Typography>
                            <Box
                                sx={{ '& h1, & h2, & h3': { color: 'primary.main', mt: 2, mb: 1 } }}
                                dangerouslySetInnerHTML={{ __html: lesson.content }}
                            />
                        </Paper>

                        {/* Controls */}
                        <Paper sx={{ p: 3, mt: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<PrevIcon />}
                                    onClick={() => setCurrentLesson(Math.max(0, currentLesson - 1))}
                                    disabled={currentLesson === 0}
                                >
                                    Previous
                                </Button>

                                <Button
                                    variant="contained"
                                    endIcon={currentLesson === course.lessons.length - 1 ? <TrophyIcon /> : <NextIcon />}
                                    onClick={handleLessonComplete}
                                    size="large"
                                    sx={{
                                        background: currentLesson === course.lessons.length - 1
                                            ? 'linear-gradient(45deg, #ff6b6b, #ee5a24)'
                                            : 'linear-gradient(45deg, #4caf50, #45a049)'
                                    }}
                                >
                                    {currentLesson === course.lessons.length - 1 ? 'Complete Course' : 'Next Lesson'}
                                </Button>
                            </Box>
                        </Paper>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default CoursePlayer;
