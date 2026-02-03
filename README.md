# Med AI Club Website

A comprehensive full-stack MERN (MongoDB, Express, React, Node.js) application for managing a medical AI student club. Features role-based authentication, content management, event organization, project showcasing, and member management.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [User Roles](#user-roles)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Public Features
- **Home Page**: Hero section with club overview and featured content
- **About Page**: Club mission, vision, and activities
- **Team Page**: Display faculty advisors, core team, and members
- **Events Page**: Browse upcoming and past events with filtering
- **Projects Page**: Showcase club projects with detailed information
- **AI Showcase**: Interactive AI demonstrations (under development)
- **Contact Form**: Submit inquiries and messages
- **Join Us**: Application form for new members

### Authenticated User Features
- **User Profile**: Update personal information and password
- **Event Registration**: Register for club events
- **Project Collaboration**: View and contribute to projects

### Member Features (In addition to user features)
- **Dashboard**: Personal dashboard with member statistics
- **Project Submission**: Submit new project proposals

### Admin Features (In addition to all above)
- **Admin Dashboard**: Comprehensive statistics and quick actions
- **User Management**: View, edit, and manage user accounts
- **Team Management**: Add, edit, and remove team members
- **Event Management**: Create, edit, delete, and feature events
- **Project Management**: Manage all club projects
- **Contact Management**: View and respond to contact messages
- **Join Request Management**: Review and approve membership applications
- **Content Management (CMS)**: Edit website content dynamically

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │   Pages     │  │  Components  │  │     Services     │  │
│  │  - Home     │  │  - Navbar    │  │  - API Client    │  │
│  │  - About    │  │  - Footer    │  │  - Data Service  │  │
│  │  - Events   │  │  - Modal     │  │  - Auth Service  │  │
│  │  - Projects │  │  - Alert     │  │                  │  │
│  │  - Admin    │  │  - Loading   │  │                  │  │
│  └─────────────┘  └──────────────┘  └──────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Context (State Management)                  │  │
│  │           - AuthContext (User, Roles)                │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                    HTTP/HTTPS (REST API)
                              │
┌─────────────────────────────────────────────────────────────┐
│                    SERVER (Express.js)                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │   Routes    │  │ Middleware   │  │   Controllers    │  │
│  │  - Auth     │  │  - Auth      │  │  - Auth          │  │
│  │  - Users    │  │  - Role      │  │  - User          │  │
│  │  - Events   │  │  - Error     │  │  - Event         │  │
│  │  - Projects │  │              │  │  - Project       │  │
│  │  - Content  │  │              │  │  - Content       │  │
│  └─────────────┘  └──────────────┘  └──────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Models (Mongoose)                  │  │
│  │  - User  - TeamMember  - Event  - Project           │  │
│  │  - JoinRequest  - Contact  - Content  - Stats       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                         MongoDB Driver
                              │
┌─────────────────────────────────────────────────────────────┐
│                      DATABASE (MongoDB)                      │
├─────────────────────────────────────────────────────────────┤
│  Collections:                                                │
│  - users          - teammembers      - events               │
│  - projects       - joinrequests     - contacts             │
│  - contents       - stats                                    │
└─────────────────────────────────────────────────────────────┘
```

### Request Flow

1. **User Interaction**: User interacts with React components
2. **Action Dispatch**: Component calls service function
3. **HTTP Request**: Axios sends request to Express API
4. **Authentication**: JWT token verified by auth middleware
5. **Authorization**: Role middleware checks permissions
6. **Controller Logic**: Controller processes request
7. **Database Operation**: Mongoose model interacts with MongoDB
8. **Response**: Data flows back through the stack
9. **State Update**: React context/state updated
10. **UI Render**: Component re-renders with new data

## 🛠️ Technology Stack

### Frontend
- **React 18.x**: UI library with hooks
- **React Router DOM 6.x**: Client-side routing
- **Vite 5.x**: Build tool and dev server
- **Tailwind CSS 3.x**: Utility-first CSS framework
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **PostCSS**: CSS processing

### Backend
- **Node.js**: JavaScript runtime
- **Express.js 4.x**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose 8.x**: MongoDB ODM
- **JWT (jsonwebtoken)**: Authentication tokens
- **bcryptjs**: Password hashing
- **express-validator**: Request validation
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment configuration

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/mediai-website.git
   cd mediai-website
   ```

2. **Install Server Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Client Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure Environment Variables**
   
   Create `server/.env` file:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/medai_club
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   JWT_EXPIRE=7d
   ```

   Create `client/.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start MongoDB**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

6. **Seed Database** (Optional but recommended)
   ```bash
   cd server
   npm run seed
   ```

7. **Start Development Servers**

   Terminal 1 - Backend:
   ```bash
   cd server
   npm run dev
   ```

   Terminal 2 - Frontend:
   ```bash
   cd client
   npm run dev
   ```

8. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api

### Default Login Credentials

After seeding the database:

| Role    | Email                   | Password      |
|---------|-------------------------|---------------|
| Admin   | admin@medaiclub.com     | Admin@123456  |
| Member  | member@medaiclub.com    | Member@123456 |
| User    | user@medaiclub.com      | User@123456   |

## 📁 Project Structure

```
mediai-Website/
├── client/                      # React frontend application
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── admin/          # Admin panel components
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── ManageUsers.jsx
│   │   │   │   ├── ManageTeam.jsx
│   │   │   │   ├── ManageEvents.jsx
│   │   │   │   ├── ManageProjects.jsx
│   │   │   │   ├── ManageContacts.jsx
│   │   │   │   ├── ManageJoinRequests.jsx
│   │   │   │   ├── ManageContent.jsx
│   │   │   │   ├── TeamForm.jsx
│   │   │   │   ├── EventForm.jsx
│   │   │   │   └── ProjectForm.jsx
│   │   │   ├── auth/           # Authentication components
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── common/         # Reusable components
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Loading.jsx
│   │   │   │   ├── Alert.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   └── pages/          # Page components
│   │   │       ├── Home.jsx
│   │   │       ├── About.jsx
│   │   │       ├── Team.jsx
│   │   │       ├── Events.jsx
│   │   │       ├── EventDetail.jsx
│   │   │       ├── Projects.jsx
│   │   │       ├── ProjectDetail.jsx
│   │   │       ├── Contact.jsx
│   │   │       ├── JoinUs.jsx
│   │   │       ├── AIShowcase.jsx
│   │   │       └── Profile.jsx
│   │   ├── context/            # React Context
│   │   │   └── AuthContext.jsx # Authentication state
│   │   ├── hooks/              # Custom hooks
│   │   │   └── useData.js      # Data fetching hook
│   │   ├── services/           # API services
│   │   │   ├── api.js          # Axios instance
│   │   │   └── dataService.js  # API calls
│   │   ├── utils/              # Utility functions
│   │   │   └── helpers.js
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   ├── index.html              # HTML template
│   ├── package.json
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind configuration
│   └── postcss.config.js       # PostCSS configuration
│
├── server/                     # Express backend application
│   ├── src/
│   │   ├── config/             # Configuration files
│   │   │   ├── config.js       # App configuration
│   │   │   └── db.js           # Database connection
│   │   ├── controllers/        # Route controllers
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── teamController.js
│   │   │   ├── eventController.js
│   │   │   ├── projectController.js
│   │   │   ├── contactController.js
│   │   │   ├── joinRequestController.js
│   │   │   └── contentController.js
│   │   ├── middleware/         # Express middleware
│   │   │   ├── authMiddleware.js   # JWT verification
│   │   │   ├── roleMiddleware.js   # Role checking
│   │   │   └── errorHandler.js     # Error handling
│   │   ├── models/             # Mongoose models
│   │   │   ├── User.js
│   │   │   ├── TeamMember.js
│   │   │   ├── Event.js
│   │   │   ├── Project.js
│   │   │   ├── JoinRequest.js
│   │   │   ├── Contact.js
│   │   │   ├── Content.js
│   │   │   └── Stats.js
│   │   ├── routes/             # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── teamRoutes.js
│   │   │   ├── eventRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── contactRoutes.js
│   │   │   ├── joinRoutes.js
│   │   │   └── contentRoutes.js
│   │   ├── seed/               # Database seeding
│   │   │   └── seedData.js
│   │   ├── utils/              # Utility functions
│   │   │   ├── generateToken.js
│   │   │   └── validators.js
│   │   └── app.js              # Express app setup
│   ├── .env                    # Environment variables
│   └── package.json
│
├── docs/                       # Documentation (you're here!)
│   ├── API.md                  # API documentation
│   ├── ARCHITECTURE.md         # Architecture details
│   ├── DEPLOYMENT.md           # Deployment guide
│   └── FEATURES.md             # Feature documentation
│
└── README.md                   # This file
```

## 🔐 User Roles

### Role Hierarchy

```
Admin
  ├── Full access to all features
  ├── User management
  ├── Content management
  └── All Member and User features

Member
  ├── Access to member dashboard
  ├── Project submission
  ├── Event registration
  └── All User features

User (Regular)
  ├── Browse public content
  ├── Event registration
  ├── Profile management
  └── Contact form submission
```

### Role Permissions Matrix

| Feature                    | Public | User | Member | Admin |
|---------------------------|--------|------|--------|-------|
| View Pages                | ✅     | ✅   | ✅     | ✅    |
| Register/Login            | ✅     | ✅   | ✅     | ✅    |
| Submit Contact Form       | ✅     | ✅   | ✅     | ✅    |
| Apply for Membership      | ✅     | ✅   | ✅     | ✅    |
| View Profile              | ❌     | ✅   | ✅     | ✅    |
| Register for Events       | ❌     | ✅   | ✅     | ✅    |
| Member Dashboard          | ❌     | ❌   | ✅     | ✅    |
| Submit Projects           | ❌     | ❌   | ✅     | ✅    |
| Admin Dashboard           | ❌     | ❌   | ❌     | ✅    |
| Manage Users              | ❌     | ❌   | ❌     | ✅    |
| Manage Team               | ❌     | ❌   | ❌     | ✅    |
| Manage Events             | ❌     | ❌   | ❌     | ✅    |
| Manage Projects           | ❌     | ❌   | ❌     | ✅    |
| Manage Content            | ❌     | ❌   | ❌     | ✅    |
| View Contact Messages     | ❌     | ❌   | ❌     | ✅    |
| Review Join Requests      | ❌     | ❌   | ❌     | ✅    |

## 🌍 Environment Variables

### Server Environment Variables

| Variable       | Description                          | Default                              |
|---------------|--------------------------------------|--------------------------------------|
| NODE_ENV      | Environment (development/production) | development                          |
| PORT          | Server port                          | 5000                                 |
| MONGODB_URI   | MongoDB connection string            | mongodb://localhost:27017/medai_club |
| JWT_SECRET    | Secret key for JWT                   | (required - no default)              |
| JWT_EXPIRE    | JWT token expiration                 | 7d                                   |
| ADMIN_EMAIL   | Default admin email (for seeding)    | admin@medaiclub.com                  |
| ADMIN_PASSWORD| Default admin password (for seeding) | Admin@123456                         |

### Client Environment Variables

| Variable        | Description              | Default                    |
|----------------|--------------------------|----------------------------|
| VITE_API_URL   | Backend API base URL     | http://localhost:5000/api  |

## 📚 Documentation

For more detailed documentation, see:

- **[API Documentation](./docs/API.md)**: Complete API endpoint reference
- **[Architecture Documentation](./docs/ARCHITECTURE.md)**: Detailed system architecture
- **[Feature Documentation](./docs/FEATURES.md)**: Feature specifications and workflows
- **[Deployment Guide](./docs/DEPLOYMENT.md)**: Production deployment instructions

## 🧪 Testing

### Run Tests

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test

# E2E tests
npm run test:e2e
```

## 📦 Building for Production

### Build Frontend

```bash
cd client
npm run build
```

The build output will be in `client/dist/`.

### Build Backend

The backend doesn't require a build step but ensure:
1. All dependencies are installed
2. Environment variables are set
3. MongoDB is accessible

## 🚀 Deployment

See [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed deployment instructions including:
- Heroku deployment
- AWS deployment
- Docker deployment
- Environment configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Med AI Club Team** - *Initial work*

## 🙏 Acknowledgments

- React and Express.js communities
- Tailwind CSS team
- MongoDB team
- All contributors

## 📧 Support

For support and questions:
- Email: contact@medaiclub.com
- GitHub Issues: [Create an issue](https://github.com/your-org/mediai-website/issues)
- Documentation: See `/docs` folder

---

**Built with ❤️ by Med AI Club**
