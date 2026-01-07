# 🎓 QuickLearnEdu - Online Learning Platform

A modern, full-stack MERN (MongoDB, Express.js, React.js, Node.js) learning management system with Google OAuth authentication, video course streaming, and certificate generation.

![QuickLearnEdu Banner](./screenshots/banner.png)

## 🌟 **Features**

- 🔐 **Google OAuth Authentication** - Secure login with Google accounts
- 🎭 **Demo Account** - Test the platform without Google setup
- 📚 **Course Management** - Browse, enroll, and manage courses
- 🎬 **Video Streaming** - YouTube integration for seamless video learning
- 📊 **Progress Tracking** - Track course completion and lesson progress
- 📜 **Certificate Generation** - Download completion certificates
- 🎨 **Material-UI Design** - Modern, responsive user interface
- 🔒 **JWT Authentication** - Secure token-based authentication
- 📱 **Mobile Responsive** - Works perfectly on all devices

## 🖼️ **Screenshots**

### Login Page
![Login Page](./screenshots/login.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Certificate
![Certificate](./screenshots/certificate.png)

## 🛠️ **Tech Stack**

### Frontend
- **React.js** - UI framework
- **Material-UI** - Component library
- **React Router** - Navigation
- **Axios** - HTTP client
- **React YouTube** - Video integration

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Passport.js** - Authentication
- **JWT** - Token authentication
- **Google OAuth 2.0** - Social authentication

### Development Tools
- **Nodemon** - Development server
- **ESLint** - Code linting
- **Webpack** - Module bundler (via Create React App)

## 📋 **Prerequisites**

Before running this project, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (optional - uses in-memory database by default)
- **Google Cloud Console account** (for OAuth setup)

## 🚀 **Quick Start**

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/quicklearnedu.git
cd quicklearnedu
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Environment Setup
Create `.env` files in both backend and frontend directories:

**Backend (.env):**
```env
MONGO_URI=mongodb://localhost:27017/quicklearn
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
BASE_URL=http://localhost:5000
SESSION_SECRET=your_session_secret
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000
PORT=5000
```

**Frontend (.env.local):**
```env
REACT_APP_API_URL=http://localhost:5000
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 6. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🔧 **Configuration**

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Configure OAuth consent screen
5. Create OAuth 2.0 credentials
6. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`
7. Update your `.env` file with the credentials

**For detailed setup instructions, see: [GOOGLE_OAUTH_SETUP.md](./GOOGLE_OAUTH_SETUP.md)**

### MongoDB Setup
The project uses in-memory MongoDB by default for easy development. For production:
1. Install MongoDB locally or use MongoDB Atlas
2. Update `MONGO_URI` in your `.env` file

## 📚 **API Endpoints**

### Authentication
- `POST /auth/google` - Google OAuth login
- `POST /auth/demo/login` - Demo account login
- `POST /auth/jwt/login` - JWT login
- `POST /auth/logout` - Logout
- `GET /auth/verify` - Verify JWT token

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses/:id/enroll` - Enroll in course
- `PUT /api/courses/:id/complete` - Mark course complete

## 🎯 **Usage**

### Demo Login (No Setup Required)
1. Visit http://localhost:3000
2. Click "Try Demo Account"
3. Explore the platform with sample data

### Google OAuth Login
1. Configure Google OAuth (see setup guide)
2. Click "Sign in with Google"
3. Authorize the application

### Course Features
- **Browse Courses**: View available courses on dashboard
- **Enroll**: Click "Enroll Now" to start learning
- **Watch Videos**: YouTube integration for seamless playback
- **Track Progress**: Mark lessons as complete
- **Generate Certificate**: Download upon course completion

## 📁 **Project Structure**

```
quicklearnedu/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── googleOAuth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Course.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── courseRoutes.js
│   ├── middlewares/
│   │   └── auth.js
│   ├── utils/
│   │   └── jwt.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CoursePlayer.jsx
│   │   │   ├── Certificate.jsx
│   │   │   └── LoadingBoundary.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── api/
│   │   │   └── index.js
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.local
│   └── package.json
├── screenshots/
├── docs/
├── README.md
└── GOOGLE_OAUTH_SETUP.md
```

## 🔍 **Sample Data**

The application comes pre-loaded with:
- **3 Sample Courses** with video lessons
- **Demo User Account** for testing
- **Certificate Templates** for completion

## 🎨 **Customization**

### Theme Customization
Modify the Material-UI theme in `frontend/src/App.js`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea', // Change primary color
    },
    secondary: {
      main: '#764ba2', // Change secondary color
    },
  },
});
```

### Course Content
Add new courses by modifying `backend/config/database.js` or through the API.

## 🐛 **Troubleshooting**

### Common Issues

1. **Google OAuth Error 401**
   - Check redirect URI configuration
   - Ensure OAuth consent screen is set up
   - Verify client ID and secret

2. **MongoDB Connection Error**
   - Use in-memory database (default)
   - Install MongoDB locally
   - Use MongoDB Atlas cloud database

3. **Port Already in Use**
   - Change ports in `.env` files
   - Kill existing processes

4. **CORS Errors**
   - Check CLIENT_URL in backend `.env`
   - Verify API_URL in frontend `.env`

### Getting Help
- Check the [Google OAuth Setup Guide](./GOOGLE_OAUTH_SETUP.md)
- Review the [Issues](../../issues) section
- Contact: your-email@gmail.com

## 📈 **Performance**

- **Loading Times**: Optimized with React.memo and useCallback
- **Bundle Size**: Code splitting for better performance
- **Database**: Efficient queries with Mongoose
- **Authentication**: JWT tokens for stateless authentication

## 🔒 **Security Features**

- **JWT Token Authentication**
- **Secure Session Management**
- **Input Validation**
- **CORS Protection**
- **Environment Variable Protection**

## 🚀 **Deployment**

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Update environment variables

### Backend (Heroku/Railway)
1. Create Procfile: `web: node server.js`
2. Set environment variables
3. Deploy to your platform

### Database (MongoDB Atlas)
1. Create cluster on MongoDB Atlas
2. Update `MONGO_URI` in production environment

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 **Author**

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your-email@gmail.com

## 🙏 **Acknowledgments**

- Material-UI team for the amazing component library
- React team for the excellent framework
- MongoDB team for the robust database
- Google for OAuth services
- YouTube for video embedding capabilities

## 📋 **Changelog**

### Version 1.0.0 (2024)
- Initial release
- Google OAuth integration
- JWT authentication
- Course management system
- Certificate generation
- Material-UI implementation
- YouTube video integration

## 🔮 **Future Features**

- [ ] User profiles and avatars
- [ ] Course ratings and reviews
- [ ] Discussion forums
- [ ] Live streaming integration
- [ ] Mobile app development
- [ ] Payment integration
- [ ] Advanced analytics
- [ ] Multi-language support

---

⭐ **If you found this project helpful, please consider giving it a star!** ⭐

![GitHub stars](https://img.shields.io/github/stars/yourusername/quicklearnedu?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/quicklearnedu?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/quicklearnedu)
![GitHub license](https://img.shields.io/github/license/yourusername/quicklearnedu)