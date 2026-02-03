# Database Schema Documentation

Complete reference for all MongoDB collections and schemas in the Med AI Club website.

## Table of Contents

- [Overview](#overview)
- [Collections](#collections)
- [Schema Details](#schema-details)
- [Relationships](#relationships)
- [Indexes](#indexes)
- [Validation Rules](#validation-rules)
- [Sample Data](#sample-data)

## Overview

The application uses MongoDB with Mongoose ODM for data modeling. The database consists of 8 main collections:

1. **users** - User accounts and authentication
2. **teammembers** - Club team members display
3. **events** - Club events and workshops
4. **projects** - Club projects showcase
5. **joinrequests** - Membership applications
6. **contacts** - Contact form submissions
7. **contents** - CMS content management
8. **stats** - Website statistics

## Collections

### Summary Table

| Collection     | Purpose                    | Key Fields                          | Average Docs |
|----------------|----------------------------|-------------------------------------|--------------|
| users          | User accounts              | email, password, role               | 50-100       |
| teammembers    | Team member profiles       | name, role, category, order         | 10-30        |
| events         | Club events                | title, date, location, category     | 20-50        |
| projects       | Project showcase           | title, status, technologies, tags   | 10-25        |
| joinrequests   | Membership applications    | email, status, major, interests     | 50-200       |
| contacts       | Contact messages           | email, subject, message, status     | 100-500      |
| contents       | CMS content                | section, content, type              | 20-50        |
| stats          | Website statistics         | key, value, label                   | 5-10         |

## Schema Details

### 1. Users Collection

**Purpose**: Store user account information and authentication data

**Collection**: `users`

**Schema**:
```javascript
{
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false  // Don't return password in queries by default
  },
  phone: {
    type: String,
    trim: true
  },
  role: {
    type: String,
    enum: ['user', 'member', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Middleware**:
```javascript
// Pre-save hook to hash password
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Pre-save hook to update timestamp
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});
```

**Methods**:
```javascript
// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
```

**Indexes**:
- `email`: Unique, for fast lookups
- `role`: For role-based queries
- `isActive`: For filtering active users

---

### 2. Team Members Collection

**Purpose**: Store information about club members for the team page

**Collection**: `teammembers`

**Schema**:
```javascript
{
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Please add a role'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['faculty', 'core', 'member'],
    default: 'member'
  },
  bio: {
    type: String,
    trim: true,
    maxlength: [500, 'Bio cannot be more than 500 characters']
  },
  image: {
    type: String,  // URL to image
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  linkedin: {
    type: String,
    trim: true
  },
  github: {
    type: String,
    trim: true
  },
  twitter: {
    type: String,
    trim: true
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- Compound: `{ category: 1, order: 1 }`
- `isActive`: For filtering

**Validation Notes**:
- Email is optional but validated if provided
- Social links are optional
- Category must be one of: faculty, core, member
- Order determines display sequence within category

---

### 3. Events Collection

**Purpose**: Store club events, workshops, and activities

**Collection**: `events`

**Schema**:
```javascript
{
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    trim: true
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [300, 'Short description cannot be more than 300 characters']
  },
  date: {
    type: Date,
    required: [true, 'Please add a date']
  },
  endDate: {
    type: Date
  },
  time: {
    type: String,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['workshop', 'seminar', 'hackathon', 'meetup'],
    default: 'workshop'
  },
  registrationLink: {
    type: String,
    trim: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- `date`: For date-based queries
- `category`: For filtering by category
- `isFeatured`: For featured events
- `isActive`: For active events
- Text index: `{ title: 'text', description: 'text' }`

**Virtual Fields**:
```javascript
// Check if event is upcoming
eventSchema.virtual('isUpcoming').get(function() {
  return this.date > new Date();
});
```

---

### 4. Projects Collection

**Purpose**: Showcase club projects and research

**Collection**: `projects`

**Schema**:
```javascript
{
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    trim: true
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [300, 'Short description cannot be more than 300 characters']
  },
  image: {
    type: String,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  technologies: [{
    type: String,
    trim: true
  }],
  githubLink: {
    type: String,
    trim: true,
    match: [
      /^https?:\/\/(www\.)?github\.com\/.+/,
      'Please add a valid GitHub URL'
    ]
  },
  demoLink: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['planning', 'in-progress', 'completed'],
    default: 'planning'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  teamMembers: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      trim: true
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- `status`: For status filtering
- `isFeatured`: For featured projects
- `tags`: For tag-based queries
- Text index: `{ title: 'text', description: 'text' }`

---

### 5. Join Requests Collection

**Purpose**: Handle membership application submissions

**Collection**: `joinrequests`

**Schema**:
```javascript
{
  name: {
    type: String,
    required: [true, 'Please add your name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add your email'],
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String,
    trim: true
  },
  year: {
    type: String,
    trim: true
  },
  major: {
    type: String,
    trim: true
  },
  interests: {
    type: String,
    trim: true
  },
  experience: {
    type: String,
    trim: true
  },
  why: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: {
    type: Date
  },
  notes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- `status`: For filtering by status
- `email`: For checking duplicates
- `createdAt`: For sorting

---

### 6. Contacts Collection

**Purpose**: Store contact form submissions

**Collection**: `contacts`

**Schema**:
```javascript
{
  name: {
    type: String,
    required: [true, 'Please add your name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add your email'],
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  subject: {
    type: String,
    required: [true, 'Please add a subject'],
    trim: true
  },
  message: {
    type: String,
    required: [true, 'Please add a message'],
    trim: true
  },
  status: {
    type: String,
    enum: ['unread', 'read', 'replied'],
    default: 'unread'
  },
  reply: {
    type: String,
    trim: true
  },
  repliedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  repliedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- `status`: For filtering
- `createdAt`: For sorting
- `email`: For sender lookup

---

### 7. Contents Collection

**Purpose**: Store CMS-managed website content

**Collection**: `contents`

**Schema**:
```javascript
{
  page: {
    type: String,
    enum: ['home', 'about', 'contact', 'events', 'projects', 'team', 'ai-showcase', 'global']
  },
  section: {
    type: String,
    required: [true, 'Please add a section'],
    trim: true
  },
  key: {
    type: String,
    trim: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed
  },
  content: {
    type: mongoose.Schema.Types.Mixed
  },
  type: {
    type: String,
    enum: ['text', 'html', 'json', 'array', 'image', 'number', 'boolean', 'page'],
    default: 'text'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- Compound unique (sparse): `{ page: 1, section: 1, key: 1 }`
- `section`: For section queries

**Notes**:
- Flexible schema allows different content types
- Can store text, JSON objects, arrays, etc.
- Updated by admin users only

---

### 8. Stats Collection

**Purpose**: Store website statistics

**Collection**: `stats`

**Schema**:
```javascript
{
  key: {
    type: String,
    required: [true, 'Please add a key'],
    unique: true,
    trim: true
  },
  value: {
    type: Number,
    required: [true, 'Please add a value'],
    default: 0
  },
  label: {
    type: String,
    required: [true, 'Please add a label'],
    trim: true
  },
  icon: {
    type: String,
    trim: true
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- `key`: Unique
- `order`: For ordered display

---

## Relationships

### Entity Relationship Diagram

```
┌─────────────┐
│    User     │
└─────────────┘
      │
      ├──────────────┐
      │              │
      ├─(creates)────▼─────────────┐
      │              │    Event    │
      │              └─────────────┘
      │
      ├─(creates)────▼─────────────┐
      │              │   Project   │
      │              └─────────────┘
      │
      ├─(reviews)────▼──────────────────┐
      │              │  JoinRequest     │
      │              └──────────────────┘
      │
      ├─(replies)────▼─────────────┐
      │              │   Contact   │
      │              └─────────────┘
      │
      └─(updates)────▼─────────────┐
                     │   Content   │
                     └─────────────┘

┌─────────────────┐
│  TeamMember     │  (No direct relationships)
└─────────────────┘

┌─────────────────┐
│     Stats       │  (No direct relationships)
└─────────────────┘
```

### Relationship Types

**One-to-Many Relationships:**
- User → Events (one user creates many events)
- User → Projects (one user creates many projects)
- User → JoinRequests (one user reviews many join requests)
- User → Contacts (one user replies to many contact messages)
- User → Contents (one user updates many content items)

**Population Examples:**

```javascript
// Populate event creator
const event = await Event.findById(id).populate('createdBy', 'name email');

// Populate project creator
const project = await Project.findById(id).populate('createdBy', 'name email');

// Populate join request reviewer
const request = await JoinRequest.findById(id)
  .populate('reviewedBy', 'name email');

// Populate contact replier
const contact = await Contact.findById(id)
  .populate('repliedBy', 'name email');
```

---

## Indexes

### Index Strategy

**Purpose of Indexes:**
- Speed up queries
- Enforce uniqueness
- Support sorting
- Enable text search

### Index List

| Collection    | Index                           | Type      | Purpose                    |
|---------------|---------------------------------|-----------|----------------------------|
| users         | email                           | Unique    | Fast login lookup          |
| users         | role                            | Single    | Role-based queries         |
| users         | isActive                        | Single    | Active user filtering      |
| teammembers   | {category: 1, order: 1}         | Compound  | Sorted team display        |
| teammembers   | isActive                        | Single    | Active member filtering    |
| events        | date                            | Single    | Date-based queries         |
| events        | category                        | Single    | Category filtering         |
| events        | isFeatured                      | Single    | Featured events            |
| events        | {title: text, description: text}| Text      | Full-text search           |
| projects      | status                          | Single    | Status filtering           |
| projects      | tags                            | Multi     | Tag-based queries          |
| projects      | {title: text, description: text}| Text      | Full-text search           |
| joinrequests  | status                          | Single    | Status filtering           |
| joinrequests  | email                           | Single    | Duplicate checking         |
| contacts      | status                          | Single    | Status filtering           |
| contacts      | createdAt                       | Single    | Chronological sorting      |
| contents      | {page: 1, section: 1, key: 1}   | Compound  | Unique content lookup      |
| stats         | key                             | Unique    | Unique stat keys           |

### Creating Indexes

Indexes are automatically created by Mongoose based on schema definitions. To manually create:

```javascript
// Create compound index
schema.index({ field1: 1, field2: -1 });

// Create unique index
schema.index({ field: 1 }, { unique: true });

// Create sparse index (allows null values)
schema.index({ field: 1 }, { sparse: true });

// Create text index
schema.index({ field1: 'text', field2: 'text' });
```

---

## Validation Rules

### Common Validation Patterns

**Email Validation:**
```javascript
match: [
  /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
  'Please add a valid email'
]
```

**URL Validation:**
```javascript
match: [
  /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
  'Please add a valid URL'
]
```

**String Length:**
```javascript
maxlength: [100, 'Field cannot exceed 100 characters']
minlength: [6, 'Field must be at least 6 characters']
```

**Enum Values:**
```javascript
enum: {
  values: ['value1', 'value2', 'value3'],
  message: '{VALUE} is not supported'
}
```

---

## Sample Data

### Sample User
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2a$10$...",
  "phone": "1234567890",
  "role": "user",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Sample Team Member
```json
{
  "name": "Dr. Sarah Johnson",
  "role": "Faculty Advisor",
  "category": "faculty",
  "bio": "Professor of Computer Science...",
  "image": "https://example.com/image.jpg",
  "email": "sarah.johnson@university.edu",
  "linkedin": "https://linkedin.com/in/sarahjohnson",
  "order": 1,
  "isActive": true
}
```

### Sample Event
```json
{
  "title": "AI in Healthcare Workshop",
  "description": "Full description...",
  "shortDescription": "Short description...",
  "date": "2026-02-15T00:00:00.000Z",
  "time": "10:00 AM - 4:00 PM",
  "location": "Engineering Building, Room 302",
  "image": "https://example.com/event.jpg",
  "category": "workshop",
  "registrationLink": "https://forms.google.com/...",
  "isFeatured": true,
  "isActive": true,
  "createdBy": "user_id"
}
```

### Sample Project
```json
{
  "title": "MedScan AI",
  "description": "Full description...",
  "shortDescription": "AI-powered medical image analysis",
  "image": "https://example.com/project.jpg",
  "tags": ["AI", "Healthcare", "Computer Vision"],
  "technologies": ["Python", "TensorFlow", "React"],
  "githubLink": "https://github.com/medai-club/medscan",
  "status": "in-progress",
  "isFeatured": true,
  "teamMembers": [
    { "name": "Emily Rodriguez", "role": "Project Lead" }
  ],
  "createdBy": "user_id"
}
```

---

**Last Updated:** January 25, 2026
