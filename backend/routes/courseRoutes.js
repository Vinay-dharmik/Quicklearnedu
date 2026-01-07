const express = require('express');
const Course = require('../models/Course');
const User = require('../models/User');
const { auth } = require('../middlewares/auth');
const router = express.Router();

// Get all courses
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find({ isPublished: true });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single course
router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Enroll in course
router.post('/:id/enroll', auth, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        const user = await User.findById(req.user.id);
        
        // Check if already enrolled
        if (user.enrolledCourses.includes(course._id)) {
            return res.status(400).json({ error: 'Already enrolled in this course' });
        }

        user.enrolledCourses.push(course._id);
        course.enrolledStudents += 1;
        
        await user.save();
        await course.save();

        res.json({ message: 'Successfully enrolled in course' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Complete course
router.post('/:id/complete', auth, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        const user = await User.findById(req.user.id);
        
        // Check if enrolled
        if (!user.enrolledCourses.includes(course._id)) {
            return res.status(400).json({ error: 'Not enrolled in this course' });
        }

        // Check if already completed
        if (user.completedCourses.includes(course._id)) {
            return res.status(400).json({ error: 'Course already completed' });
        }

        user.completedCourses.push(course._id);
        
        // Add certificate
        user.certificates.push({
            courseId: course._id,
            issuedDate: new Date(),
            certificateUrl: `/certificates/${user._id}/${course._id}`
        });

        await user.save();

        res.json({ message: 'Course completed successfully', certificate: user.certificates[user.certificates.length - 1] });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user's enrolled courses
router.get('/user/enrolled', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('enrolledCourses');
        res.json(user.enrolledCourses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
