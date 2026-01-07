const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;

const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI;
        
        // If MongoDB URI is not set or is the default local one, use in-memory database
        if (!mongoUri || mongoUri === 'mongodb://localhost:27017/quicklearn') {
            console.log('🔧 Setting up in-memory MongoDB for development...');
            mongod = await MongoMemoryServer.create({
                instance: {
                    dbName: 'quicklearn'
                }
            });
            mongoUri = mongod.getUri();
            console.log('✅ In-memory MongoDB started successfully');
        }

        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log('✅ Connected to MongoDB');
        
        // Create some sample data for testing
        await createSampleData();
        
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        console.log('\n📝 To fix this:');
        console.log('   1. Install MongoDB locally, OR');
        console.log('   2. Use MongoDB Atlas (cloud database), OR');
        console.log('   3. The app will use in-memory database for testing');
        
        // Exit process with failure
        process.exit(1);
    }
};

const createSampleData = async () => {
    try {
        const Course = require('../models/Course');
        
        // Check if courses already exist
        const existingCourses = await Course.countDocuments();
        if (existingCourses > 0) {
            console.log('📚 Sample courses already exist');
            return;
        }
        
        // Create sample courses
        const sampleCourses = [
            {
                title: 'Introduction to Web Development',
                description: 'Learn the basics of HTML, CSS, and JavaScript to build your first website.',
                instructor: 'John Doe',
                category: 'Web Development',
                difficulty: 'Beginner',
                duration: 480, // 8 hours
                lessons: [
                    {
                        title: 'Getting Started with HTML',
                        content: '<h2>Welcome to HTML</h2><p>HTML (HyperText Markup Language) is the standard markup language for creating web pages.</p><h3>Basic Structure</h3><pre><code>&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n&lt;head&gt;\n    &lt;title&gt;My First Page&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Hello World!&lt;/h1&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>',
                        videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
                        duration: 45,
                        order: 1
                    },
                    {
                        title: 'Styling with CSS',
                        content: '<h2>Introduction to CSS</h2><p>CSS (Cascading Style Sheets) is used to style and layout web pages.</p><h3>Basic Syntax</h3><pre><code>h1 {\n    color: blue;\n    font-size: 24px;\n}</code></pre>',
                        videoUrl: 'https://www.youtube.com/watch?v=1PnVor36_40',
                        duration: 60,
                        order: 2
                    },
                    {
                        title: 'JavaScript Fundamentals',
                        content: '<h2>Getting Started with JavaScript</h2><p>JavaScript is a programming language that adds interactivity to websites.</p><h3>Variables</h3><pre><code>let message = "Hello World!";\nconsole.log(message);</code></pre>',
                        videoUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
                        duration: 75,
                        order: 3
                    }
                ],
                thumbnail: 'https://via.placeholder.com/300x200/667eea/ffffff?text=Web+Development',
                isPublished: true,
                rating: 4.5,
                enrolledStudents: 125
            },
            {
                title: 'React.js for Beginners',
                description: 'Master React.js and build dynamic user interfaces with this comprehensive course.',
                instructor: 'Jane Smith',
                category: 'Frontend Development',
                difficulty: 'Intermediate',
                duration: 360, // 6 hours
                lessons: [
                    {
                        title: 'Introduction to React',
                        content: '<h2>What is React?</h2><p>React is a JavaScript library for building user interfaces, particularly web applications.</p><h3>Key Features</h3><ul><li>Component-based architecture</li><li>Virtual DOM</li><li>Unidirectional data flow</li></ul>',
                        videoUrl: 'https://www.youtube.com/watch?v=Tn6-PIqc4UM',
                        duration: 50,
                        order: 1
                    },
                    {
                        title: 'Components and JSX',
                        content: '<h2>Creating Components</h2><p>Components are the building blocks of React applications.</p><h3>Example Component</h3><pre><code>function Welcome(props) {\n  return &lt;h1&gt;Hello, {props.name}!&lt;/h1&gt;;\n}</code></pre>',
                        videoUrl: 'https://www.youtube.com/watch?v=9U3IhLAnSxM',
                        duration: 65,
                        order: 2
                    }
                ],
                thumbnail: 'https://via.placeholder.com/300x200/61dafb/ffffff?text=React.js',
                isPublished: true,
                rating: 4.8,
                enrolledStudents: 89
            },
            {
                title: 'Python Programming Fundamentals',
                description: 'Learn Python programming from scratch with hands-on examples and projects.',
                instructor: 'Mike Johnson',
                category: 'Programming',
                difficulty: 'Beginner',
                duration: 540, // 9 hours
                lessons: [
                    {
                        title: 'Python Basics',
                        content: '<h2>Welcome to Python</h2><p>Python is a high-level programming language known for its simplicity and readability.</p><h3>Your First Program</h3><pre><code>print("Hello, World!")</code></pre>',
                        videoUrl: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
                        duration: 40,
                        order: 1
                    }
                ],
                thumbnail: 'https://via.placeholder.com/300x200/3776ab/ffffff?text=Python',
                isPublished: true,
                rating: 4.6,
                enrolledStudents: 203
            }
        ];
        
        await Course.insertMany(sampleCourses);
        console.log('📚 Sample courses created successfully');
        
    } catch (error) {
        console.log('⚠️  Could not create sample data:', error.message);
    }
};

const closeDB = async () => {
    try {
        await mongoose.connection.close();
        if (mongod) {
            await mongod.stop();
        }
    } catch (error) {
        console.error('Error closing database:', error);
    }
};

module.exports = { connectDB, closeDB };
