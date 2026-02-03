# Architecture Documentation

Detailed architecture and design decisions for the Med AI Club website.

## Table of Contents

- [Overview](#overview)
- [System Architecture](#system-architecture)
- [Database Design](#database-design)
- [Authentication & Authorization](#authentication--authorization)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [API Design](#api-design)
- [Security](#security)
- [Performance](#performance)
- [Scalability](#scalability)

## Overview

The Med AI Club website is built using the MERN stack (MongoDB, Express.js, React, Node.js) with a RESTful API architecture. The application follows a three-tier architecture pattern:

1. **Presentation Layer** (React Frontend)
2. **Application Layer** (Express.js Backend)
3. **Data Layer** (MongoDB Database)

### Design Principles

- **Separation of Concerns**: Clear separation between UI, business logic, and data
- **RESTful Design**: Standard HTTP methods and status codes
- **Role-Based Access Control**: Granular permissions for different user types
- **Responsive Design**: Mobile-first approach using Tailwind CSS
- **Security First**: JWT authentication, input validation, and sanitization
- **Scalability**: Modular architecture for easy scaling
- **Maintainability**: Clean code, consistent naming, comprehensive documentation

## System Architecture

### High-Level Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        Client Browser                         │
│  ┌────────────────────────────────────────────────────────┐  │
│  │              React Application (SPA)                    │  │
│  │  - React Router (Client-side routing)                  │  │
│  │  - Context API (State management)                      │  │
│  │  - Axios (HTTP client)                                 │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
                            │
                    HTTPS/REST API
                            │
┌──────────────────────────────────────────────────────────────┐
│                      Express.js Server                        │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                    Middleware Layer                     │  │
│  │  - CORS              - Authentication                   │  │
│  │  - Body Parser       - Authorization                    │  │
│  │  - Error Handler     - Validation                       │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                     Route Layer                         │  │
│  │  - /auth  - /users   - /team   - /events              │  │
│  │  - /projects  - /contact  - /join  - /content         │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                  Controller Layer                       │  │
│  │  - Business Logic                                       │  │
│  │  - Request Validation                                   │  │
│  │  - Response Formatting                                  │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                    Model Layer (Mongoose)               │  │
│  │  - Schema Definitions                                   │  │
│  │  - Data Validation                                      │  │
│  │  - Business Rules                                       │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
                            │
                     MongoDB Driver
                            │
┌──────────────────────────────────────────────────────────────┐
│                       MongoDB Database                        │
│  Collections:                                                 │
│  - users          - teammembers      - events                │
│  - projects       - joinrequests     - contacts              │
│  - contents       - stats                                     │
└──────────────────────────────────────────────────────────────┘
```

### Request Flow

```
User Action
    │
    ├─→ React Component
    │       │
    │       ├─→ Service Function (API call)
    │       │       │
    │       │       ├─→ Axios HTTP Request
    │       │       │       │
    │       │       │       └─→ Express Route
    │       │       │               │
    │       │       │               ├─→ Authentication Middleware
    │       │       │               │       │
    │       │       │               │       ├─→ Verify JWT Token
    │       │       │               │       └─→ Attach User to Request
    │       │       │               │
    │       │       │               ├─→ Authorization Middleware
    │       │       │               │       │
    │       │       │               │       └─→ Check User Role
    │       │       │               │
    │       │       │               ├─→ Validation Middleware
    │       │       │               │       │
    │       │       │               │       └─→ Validate Request Data
    │       │       │               │
    │       │       │               └─→ Controller Function
    │       │       │                       │
    │       │       │                       ├─→ Business Logic
    │       │       │                       │
    │       │       │                       ├─→ Model/Database Query
    │       │       │                       │       │
    │       │       │                       │       └─→ MongoDB
    │       │       │                       │
    │       │       │                       └─→ Format Response
    │       │       │
    │       │       └─→ HTTP Response
    │       │
    │       └─→ Update Component State
    │
    └─→ Re-render UI
```

## Database Design

### Schema Design

#### Users Collection

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique, validated),
  password: String (required, hashed),
  phone: String,
  role: String (enum: ['user', 'member', 'admin'], default: 'user'),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `email`: Unique index for fast lookups and authentication
- `role`: For role-based queries
- `isActive`: For filtering active users

#### Team Members Collection

```javascript
{
  _id: ObjectId,
  name: String (required),
  role: String (required),
  category: String (enum: ['faculty', 'core', 'member'], required),
  bio: String,
  image: String,
  email: String (validated),
  linkedin: String,
  github: String,
  twitter: String,
  order: Number (for display ordering),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `category, order`: Compound index for sorted queries
- `isActive`: For filtering

#### Events Collection

```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  shortDescription: String,
  date: Date (required),
  endDate: Date,
  time: String,
  location: String,
  image: String,
  category: String (enum: ['workshop', 'seminar', 'hackathon', 'meetup']),
  registrationLink: String,
  isFeatured: Boolean (default: false),
  isActive: Boolean (default: true),
  createdBy: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `date`: For date-based queries (upcoming events)
- `category`: For category filtering
- `isFeatured`: For featured events
- `isActive`: For active events
- `title, description`: Text index for search

#### Projects Collection

```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  shortDescription: String,
  image: String,
  tags: [String],
  technologies: [String],
  githubLink: String,
  demoLink: String,
  status: String (enum: ['planning', 'in-progress', 'completed'], default: 'planning'),
  isFeatured: Boolean (default: false),
  teamMembers: [{
    name: String,
    role: String
  }],
  isActive: Boolean (default: true),
  createdBy: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `status`: For status filtering
- `isFeatured`: For featured projects
- `tags`: For tag-based filtering
- `title, description`: Text index for search

#### Join Requests Collection

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  phone: String,
  year: String,
  major: String,
  interests: String,
  experience: String,
  why: String,
  status: String (enum: ['pending', 'approved', 'rejected'], default: 'pending'),
  reviewedBy: ObjectId (ref: 'User'),
  reviewedAt: Date,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `status`: For status filtering
- `email`: For duplicate checking
- `createdAt`: For sorting

#### Contact Messages Collection

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  subject: String (required),
  message: String (required),
  status: String (enum: ['unread', 'read', 'replied'], default: 'unread'),
  reply: String,
  repliedBy: ObjectId (ref: 'User'),
  repliedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `status`: For status filtering
- `createdAt`: For sorting
- `email`: For finding messages by sender

#### Content Collection

```javascript
{
  _id: ObjectId,
  page: String (enum: ['home', 'about', 'contact', 'events', 'projects', 'team', 'ai-showcase', 'global']),
  section: String (required),
  key: String,
  value: Mixed,
  content: Mixed,
  type: String (enum: ['text', 'html', 'json', 'array', 'image', 'number', 'boolean', 'page'], default: 'text'),
  isActive: Boolean (default: true),
  updatedBy: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `page, section, key`: Compound unique index (sparse)
- `section`: For section-based queries

#### Stats Collection

```javascript
{
  _id: ObjectId,
  key: String (required, unique),
  value: Number (required),
  label: String (required),
  icon: String,
  order: Number (default: 0),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `key`: Unique index
- `order`: For ordered display

### Relationships

```
User ─────┬─→ (creates) Events
          ├─→ (creates) Projects
          ├─→ (reviews) JoinRequests
          ├─→ (replies to) Contacts
          └─→ (updates) Content

JoinRequest ───→ (reviewed by) User
Contact ───────→ (replied by) User
Event ─────────→ (created by) User
Project ───────→ (created by) User
Content ───────→ (updated by) User
```

## Authentication & Authorization

### Authentication Flow

```
1. User submits credentials (email, password)
   │
   ├─→ Server validates format
   │
   ├─→ Server queries database for user
   │
   ├─→ Server compares password hash
   │
   ├─→ If valid:
   │   ├─→ Generate JWT token with user payload
   │   ├─→ Sign with secret key
   │   └─→ Return token + user data
   │
   └─→ If invalid:
       └─→ Return 401 Unauthorized
```

### JWT Token Structure

```javascript
{
  header: {
    alg: "HS256",
    typ: "JWT"
  },
  payload: {
    id: "user_id",
    role: "user",
    iat: 1234567890,
    exp: 1234567890
  },
  signature: "..."
}
```

### Authorization Flow

```
Request with JWT Token
   │
   ├─→ Extract token from Authorization header
   │
   ├─→ Verify token signature
   │
   ├─→ Check token expiration
   │
   ├─→ Decode payload and attach user to request
   │
   ├─→ Check user role against required role
   │
   ├─→ If authorized:
   │   └─→ Proceed to controller
   │
   └─→ If unauthorized:
       └─→ Return 403 Forbidden
```

### Role Hierarchy

```
admin
  ├─→ Full system access
  ├─→ User management
  ├─→ Content management
  ├─→ All CRUD operations
  └─→ Inherits: member, user permissions

member
  ├─→ Project submission
  ├─→ Member dashboard
  ├─→ Event registration
  └─→ Inherits: user permissions

user
  ├─→ Profile management
  ├─→ Event registration
  ├─→ View public content
  └─→ Submit contact forms
```

## Frontend Architecture

### Component Structure

```
src/
├── components/
│   ├── admin/              # Admin-only components
│   │   ├── AdminDashboard  # Dashboard with stats
│   │   ├── Manage*         # CRUD management pages
│   │   └── *Form           # Create/Edit forms
│   │
│   ├── auth/               # Authentication components
│   │   ├── Login           # Login form
│   │   └── Register        # Registration form
│   │
│   ├── common/             # Shared components
│   │   ├── Navbar          # Navigation bar
│   │   ├── Footer          # Footer
│   │   ├── ProtectedRoute  # Route guards
│   │   ├── Loading         # Loading spinner
│   │   ├── Alert           # Alert messages
│   │   └── Modal           # Modal dialog
│   │
│   └── pages/              # Page components
│       ├── Home            # Landing page
│       ├── About           # About page
│       ├── Team            # Team listing
│       ├── Events          # Events listing
│       ├── EventDetail     # Single event
│       ├── Projects        # Projects listing
│       ├── ProjectDetail   # Single project
│       ├── Contact         # Contact form
│       ├── JoinUs          # Join form
│       ├── AIShowcase      # AI demos
│       └── Profile         # User profile
│
├── context/
│   └── AuthContext         # Authentication state
│
├── services/
│   ├── api                 # Axios configuration
│   └── dataService         # API functions
│
└── hooks/
    └── useData             # Data fetching hook
```

### State Management

**Context API** is used for global state:

```javascript
AuthContext
├── State:
│   ├── user (current user object)
│   ├── token (JWT token)
│   ├── loading (auth loading state)
│   └── error (auth error)
│
└── Actions:
    ├── login(email, password)
    ├── register(userData)
    ├── logout()
    ├── updateProfile(data)
    └── isAdmin() / isMember()
```

**Component State** is used for local UI state:
- Form inputs
- Modal visibility
- Loading states
- Error messages

### Routing Structure

```
Public Routes:
  / ──────────────────→ Home
  /about ─────────────→ About
  /team ──────────────→ Team
  /events ────────────→ Events
  /events/:id ────────→ EventDetail
  /projects ──────────→ Projects
  /projects/:id ──────→ ProjectDetail
  /contact ───────────→ Contact
  /join ──────────────→ JoinUs
  /ai-showcase ───────→ AIShowcase
  /login ─────────────→ Login
  /register ──────────→ Register

Protected Routes (Any authenticated user):
  /profile ───────────→ Profile

Admin Routes (Admin only):
  /admin ─────────────→ AdminDashboard
  /admin/users ───────→ ManageUsers
  /admin/team ────────→ ManageTeam
  /admin/team/new ────→ TeamForm
  /admin/team/:id ────→ TeamForm (edit)
  /admin/events ──────→ ManageEvents
  /admin/events/new ──→ EventForm
  /admin/events/:id ──→ EventForm (edit)
  /admin/projects ────→ ManageProjects
  /admin/projects/new → ProjectForm
  /admin/projects/:id → ProjectForm (edit)
  /admin/contacts ────→ ManageContacts
  /admin/join-requests → ManageJoinRequests
  /admin/content ─────→ ManageContent
```

### Data Flow

```
Component Mount
    │
    ├─→ useEffect hook
    │      │
    │      ├─→ Call service function
    │      │      │
    │      │      ├─→ API request via Axios
    │      │      │      │
    │      │      │      └─→ Backend processes
    │      │      │
    │      │      └─→ Response received
    │      │
    │      └─→ Update component state
    │
    └─→ Component renders with data
```

## Backend Architecture

### Layered Architecture

```
Routes Layer (Entry Point)
    │
    ├─→ Define HTTP endpoints
    ├─→ Apply middleware
    └─→ Route to controllers
         │
         └─→ Middleware Layer
              │
              ├─→ Authentication (verify JWT)
              ├─→ Authorization (check role)
              ├─→ Validation (validate input)
              └─→ Error handling
                   │
                   └─→ Controller Layer
                        │
                        ├─→ Request handling
                        ├─→ Business logic
                        ├─→ Input validation
                        └─→ Response formatting
                             │
                             └─→ Model Layer
                                  │
                                  ├─→ Schema definition
                                  ├─→ Data validation
                                  ├─→ Database queries
                                  └─→ Business rules
```

### Middleware Stack

```javascript
app.use(cors())                    // Enable CORS
app.use(express.json())            // Parse JSON bodies
app.use(express.urlencoded())      // Parse URL-encoded bodies

// Routes with middleware chain:
router.get('/resource', 
  protect,                         // Verify JWT
  adminOnly,                       // Check role
  validate,                        // Validate input
  controller.getResource           // Handle request
);

app.use(errorHandler)              // Global error handler
```

### Error Handling

```javascript
try-catch in controllers
    │
    ├─→ Catch errors
    │
    └─→ Pass to next(error)
         │
         └─→ Global error handler
              │
              ├─→ Log error
              ├─→ Format error response
              └─→ Send response
```

## API Design

### RESTful Principles

- **Resource-based URLs**: `/api/events`, `/api/users`
- **HTTP verbs**: GET, POST, PUT, DELETE
- **Stateless**: Each request contains all needed information
- **JSON format**: Standardized data format
- **Status codes**: Meaningful HTTP status codes

### Endpoint Naming Convention

```
GET    /api/resource          # Get all
GET    /api/resource/:id      # Get one
POST   /api/resource          # Create
PUT    /api/resource/:id      # Update
DELETE /api/resource/:id      # Delete
PUT    /api/resource/:id/action  # Custom action
```

### Response Format

All API responses follow this structure:

```javascript
// Success
{
  success: true,
  data: {...},
  message: "Optional message",
  pagination: {...}  // For lists
}

// Error
{
  success: false,
  message: "Error description"
}
```

## Security

### Security Measures

1. **Authentication**
   - JWT tokens with expiration
   - Password hashing with bcrypt (10 rounds)
   - Secure token storage

2. **Authorization**
   - Role-based access control
   - Route protection
   - Resource ownership validation

3. **Input Validation**
   - express-validator for request validation
   - Mongoose schema validation
   - Sanitization of user input

4. **CORS**
   - Configured allowed origins
   - Credentials support

5. **Environment Variables**
   - Sensitive data in .env
   - Not committed to version control

6. **Error Handling**
   - No sensitive information in errors
   - Generic error messages to clients
   - Detailed logging server-side

7. **MongoDB**
   - Parameterized queries (Mongoose)
   - No SQL injection risk
   - Input sanitization

### Security Best Practices

- HTTPS in production
- Rate limiting (to be implemented)
- Request size limits
- Helmet.js for headers (to be implemented)
- Regular dependency updates
- Security audits

## Performance

### Frontend Optimization

1. **Code Splitting**
   - Lazy loading routes
   - Dynamic imports

2. **Asset Optimization**
   - Image optimization
   - Minification (Vite handles)
   - Compression

3. **Caching**
   - Browser caching
   - API response caching (to be implemented)

4. **Rendering**
   - Virtual DOM (React)
   - Memoization where needed
   - Efficient re-renders

### Backend Optimization

1. **Database**
   - Proper indexing
   - Query optimization
   - Connection pooling

2. **API**
   - Pagination for large datasets
   - Field selection
   - Efficient queries

3. **Caching** (To be implemented)
   - Redis for session storage
   - Cache frequently accessed data

## Scalability

### Horizontal Scaling

```
Load Balancer
    │
    ├─→ Server Instance 1
    ├─→ Server Instance 2
    └─→ Server Instance 3
         │
         └─→ Shared MongoDB Cluster
```

### Vertical Scaling

- Increase server resources
- Optimize database performance
- Add read replicas

### Future Considerations

- Microservices architecture
- Message queues
- CDN for static assets
- Database sharding
- Caching layer (Redis)
- Container orchestration (Kubernetes)

---

**Last Updated:** January 25, 2026
