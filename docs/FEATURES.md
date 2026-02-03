# Features Documentation

Comprehensive guide to all features in the Med AI Club website.

## Table of Contents

- [Public Features](#public-features)
- [User Features](#user-features)
- [Member Features](#member-features)
- [Admin Features](#admin-features)
- [Content Management System](#content-management-system)
- [Feature Workflows](#feature-workflows)

## Public Features

### 1. Home Page

**Purpose**: Landing page showcasing club overview and highlights

**Features:**
- Hero section with call-to-action
- Featured events display
- Featured projects showcase
- Quick statistics (members, events, projects)
- Featured team members
- Recent news/updates

**User Journey:**
```
Land on homepage
  ↓
View hero section
  ↓
Scroll through featured content
  ↓
Click "Join Us" or explore other pages
```

**Technical Details:**
- Dynamic content loaded from database
- Responsive grid layout
- Lazy loading for images
- Smooth scrolling animations

---

### 2. About Page

**Purpose**: Provide information about the club's mission and activities

**Features:**
- Club mission and vision
- What we do section
- Club history
- Values and principles
- Contact information

**Content Sections:**
- About section
- Vision section
- Mission section
- Activities section

**Technical Details:**
- CMS-managed content
- Responsive layout
- Icon-based feature display

---

### 3. Team Page

**Purpose**: Showcase club members and leadership

**Features:**
- Faculty advisors section
- Core team members
- General members
- Member profiles with:
  - Photo
  - Name and role
  - Bio
  - Social media links (LinkedIn, GitHub, Twitter)
  - Email (optional)

**Filtering:**
- Filter by category (Faculty, Core, Members)
- Search by name

**Layout:**
- Card-based grid layout
- Responsive design (1-2-3-4 columns)
- Hover effects

**Technical Details:**
- Image optimization
- Lazy loading
- Social media integration

---

### 4. Events Page

**Purpose**: Display club events and allow registration

**Features:**
- List all events (past and upcoming)
- Event cards with:
  - Title and short description
  - Date, time, location
  - Category badge
  - Featured badge (if applicable)
  - Image thumbnail
- Click to view event details

**Filtering & Sorting:**
- Filter by category (Workshop, Seminar, Hackathon, Meetup)
- Filter upcoming vs past events
- Sort by date
- Search by title

**Event Categories:**
- Workshop
- Seminar
- Hackathon
- Meetup

**Technical Details:**
- Pagination (10 events per page)
- Date formatting
- Category color coding

---

### 5. Event Detail Page

**Purpose**: Show complete event information and registration

**Features:**
- Full event description
- Date, time, and location details
- Registration button (links to external form)
- Event image
- Category and featured status
- Related events section

**Call-to-Action:**
- Register for event button
- Share on social media (future)
- Add to calendar (future)

**Technical Details:**
- Dynamic routing (/events/:id)
- Image gallery support
- Markdown/HTML content rendering

---

### 6. Projects Page

**Purpose**: Showcase club projects

**Features:**
- Project cards with:
  - Title and short description
  - Project image
  - Technology tags
  - Status badge (Planning, In Progress, Completed)
  - Featured badge
- Click to view project details

**Filtering:**
- Filter by status
- Filter by technology
- Filter featured projects
- Search by title/description

**Status Types:**
- Planning (🔵 Blue)
- In Progress (🟡 Yellow)
- Completed (🟢 Green)

**Technical Details:**
- Tag-based filtering
- Grid layout
- Responsive design

---

### 7. Project Detail Page

**Purpose**: Show complete project information

**Features:**
- Full project description
- Technology stack
- Team members with roles
- GitHub repository link
- Live demo link (if available)
- Project status
- Tags and technologies
- Image gallery

**Call-to-Action:**
- View on GitHub
- View live demo
- Contact team

**Technical Details:**
- Dynamic routing (/projects/:id)
- Code syntax highlighting (future)
- Contributors display

---

### 8. AI Showcase Page

**Purpose**: Interactive AI demonstrations (Under Development)

**Current State:**
- "Under Development" banner
- Coming soon message
- Placeholder for future AI demos

**Planned Features:**
- Medical image analysis demo
- Chatbot demo
- Prediction model demos
- Interactive visualizations

**Technical Details:**
- Prepared for WebGL/Canvas
- API integration ready
- Model inference placeholder

---

### 9. Contact Page

**Purpose**: Allow visitors to send messages

**Features:**
- Contact form with fields:
  - Name (required)
  - Email (required)
  - Subject (required)
  - Message (required)
- Form validation
- Success/error messages
- Contact information display

**Form Validation:**
- Required field checking
- Email format validation
- Message length limits
- Real-time validation feedback

**Technical Details:**
- Client-side and server-side validation
- Email notifications (to be implemented)
- CAPTCHA protection (future)

---

### 10. Join Us Page

**Purpose**: Accept membership applications

**Features:**
- Application form with fields:
  - Personal information (name, email, phone)
  - Academic details (year, major)
  - Interests in AI/healthcare
  - Experience and skills
  - Why join statement
- Form validation
- Success confirmation

**Form Sections:**
1. Personal Information
2. Academic Details
3. Interests & Experience
4. Motivation

**Technical Details:**
- Multi-section form
- Progress indicator
- Auto-save drafts (future)
- File upload for resume (future)

---

## User Features

### 11. User Registration

**Purpose**: Create new user account

**Features:**
- Registration form with:
  - Name
  - Email
  - Password (with strength indicator)
  - Phone (optional)
- Email validation
- Password requirements:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character
- Terms acceptance checkbox

**Workflow:**
```
Fill registration form
  ↓
Validate input
  ↓
Create account
  ↓
Auto-login with JWT
  ↓
Redirect to profile
```

**Technical Details:**
- Password hashing (bcrypt)
- Email uniqueness check
- JWT token generation
- Welcome email (future)

---

### 12. User Login

**Purpose**: Authenticate existing users

**Features:**
- Login form with:
  - Email
  - Password
- "Remember me" option
- "Forgot password" link (future)
- Error messages

**Workflow:**
```
Enter credentials
  ↓
Validate credentials
  ↓
Generate JWT token
  ↓
Store token in context
  ↓
Redirect based on role:
  - Admin → Admin Dashboard
  - Member → Member Dashboard
  - User → Profile
```

**Technical Details:**
- JWT authentication
- Secure password comparison
- Token expiration (7 days)
- Refresh token (future)

---

### 13. User Profile

**Purpose**: Manage user account

**Features:**
- View profile information
- Edit profile:
  - Name
  - Phone
  - Email (read-only)
- Change password
- Profile completion indicator
- Account settings

**Sections:**
1. **Personal Information**
   - Name, email, phone
   - Edit button

2. **Account Security**
   - Change password
   - Two-factor authentication (future)

3. **Preferences** (Future)
   - Email notifications
   - Newsletter subscription

**Technical Details:**
- Protected route (requires auth)
- Password change validation
- Profile update API

---

### 14. Event Registration

**Purpose**: Register for club events

**Features:**
- Browse events
- Click "Register" button
- Redirect to registration form
- Track registered events (future)

**Workflow:**
```
Browse events
  ↓
Click register button
  ↓
Open registration link
  ↓
Fill external form
  ↓
Confirmation email
```

**Future Enhancements:**
- Internal registration system
- Registration tracking
- Event reminders
- Check-in system

---

## Member Features

### 15. Member Dashboard

**Purpose**: Member-specific dashboard (Future)

**Planned Features:**
- Member statistics
- Assigned projects
- Upcoming events
- Recent activity
- Contribution history

**Current State:**
- Uses same dashboard as regular users
- Additional permissions for project submission

---

### 16. Project Submission

**Purpose**: Allow members to submit project ideas

**Features:**
- Project proposal form
- Submit for admin review
- Track submission status
- Edit submitted projects

**Workflow:**
```
Access project submission
  ↓
Fill project details
  ↓
Submit for review
  ↓
Admin reviews
  ↓
Approved/Rejected
  ↓
If approved: Published to projects page
```

---

## Admin Features

### 17. Admin Dashboard

**Purpose**: Central admin control panel

**Features:**
- **Statistics Cards:**
  - Total users
  - Total team members
  - Total events (with upcoming count)
  - Total projects
  - Pending join requests
  - Unread messages

- **Quick Actions:**
  - Add team member
  - Create event
  - Add project
  - Manage content

- **Recent Activity:**
  - Latest join requests
  - Recent contact messages
  - Upcoming events

**Workflow:**
```
Admin logs in
  ↓
View dashboard with stats
  ↓
Choose action:
  - Manage resources
  - Review requests
  - Update content
```

**Technical Details:**
- Real-time statistics
- Quick action buttons
- Activity feed
- Data visualization

---

### 18. User Management

**Purpose**: Manage all user accounts

**Features:**
- **User List:**
  - Name, email, role, status
  - Created date
  - Actions (edit, delete, toggle status)

- **Filtering & Search:**
  - Search by name/email
  - Filter by role
  - Filter by status (active/inactive)
  - Pagination

- **User Actions:**
  - View user details
  - Change user role (user → member → admin)
  - Activate/deactivate account
  - Delete user

**Workflow:**
```
View users list
  ↓
Search/filter users
  ↓
Select user
  ↓
Perform action:
  - Change role
  - Toggle status
  - Delete
```

**Technical Details:**
- Server-side pagination
- Role change confirmation
- Cascading delete protection

---

### 19. Team Management

**Purpose**: Manage team members display

**Features:**
- **Team List View:**
  - Member cards with photo
  - Name, role, category
  - Order number
  - Active status
  - Actions (edit, delete, reorder)

- **Add/Edit Team Member:**
  - Personal info (name, role, bio)
  - Category (faculty/core/member)
  - Photo upload
  - Social media links
  - Display order
  - Active status

- **Reordering:**
  - Drag-and-drop reorder (future)
  - Manual order number input

**Workflow - Add Member:**
```
Click "Add Team Member"
  ↓
Fill form with details
  ↓
Upload photo
  ↓
Set category and order
  ↓
Save
  ↓
Member appears on team page
```

**Workflow - Edit Member:**
```
Click edit on member card
  ↓
Form pre-filled with data
  ↓
Modify details
  ↓
Save changes
  ↓
Team page updated
```

**Technical Details:**
- Image upload handling
- URL validation for social links
- Order conflict resolution

---

### 20. Event Management

**Purpose**: Full event CRUD operations

**Features:**
- **Event List:**
  - All events with details
  - Status indicators
  - Featured badge
  - Actions (edit, delete, toggle featured)

- **Create/Edit Event:**
  - Basic info (title, description)
  - Date and time
  - Location
  - Category selection
  - Image upload
  - Registration link
  - Featured toggle
  - Active status

- **Event Actions:**
  - Toggle featured status
  - Toggle active status
  - Delete event
  - Duplicate event (future)

**Workflow - Create Event:**
```
Click "Create Event"
  ↓
Fill event details
  ↓
Upload event image
  ↓
Set category and date
  ↓
Add registration link
  ↓
Mark as featured (optional)
  ↓
Save
  ↓
Event published
```

**Technical Details:**
- Date picker integration
- Image preview
- Draft saving (future)
- Event templates (future)

---

### 21. Project Management

**Purpose**: Manage all projects

**Features:**
- **Project List:**
  - Project cards
  - Status and featured badges
  - Technology tags
  - Actions (edit, delete, toggle featured)

- **Create/Edit Project:**
  - Basic info (title, description)
  - Short description
  - Image upload
  - Status selection
  - Tags input
  - Technologies array
  - GitHub/demo links
  - Team members list
  - Featured toggle

- **Project Actions:**
  - Toggle featured status
  - Change status
  - Delete project

**Workflow - Create Project:**
```
Click "Add Project"
  ↓
Fill project details
  ↓
Add tags and technologies
  ↓
Add team members
  ↓
Add links (GitHub, demo)
  ↓
Set status
  ↓
Upload image
  ↓
Save
  ↓
Project published
```

**Technical Details:**
- Multi-select for tags
- Dynamic team member input
- Link validation
- Status workflow

---

### 22. Contact Message Management

**Purpose**: Handle contact form submissions

**Features:**
- **Message List:**
  - Sender info
  - Subject
  - Status badge (unread/read/replied)
  - Date received
  - Actions (view, reply, delete)

- **Message Details:**
  - Full message content
  - Sender information
  - Timestamp
  - Status
  - Reply history

- **Actions:**
  - Mark as read
  - Reply to message
  - Delete message
  - Export messages (future)

**Workflow:**
```
View messages list
  ↓
Filter by status
  ↓
Click to view message
  ↓
Read full content
  ↓
Reply or mark as read
  ↓
Status updated
```

**Technical Details:**
- Email integration for replies
- Status tracking
- Search and filter
- Pagination

---

### 23. Join Request Management

**Purpose**: Review membership applications

**Features:**
- **Request List:**
  - Applicant name and email
  - Major and year
  - Status (pending/approved/rejected)
  - Date submitted
  - Actions (view, approve, reject)

- **Request Details:**
  - Personal information
  - Academic details
  - Interests and experience
  - Motivation statement
  - Status and review notes

- **Actions:**
  - Approve request → Upgrade user to member
  - Reject request with reason
  - Add review notes
  - Delete request

**Workflow - Review Request:**
```
View pending requests
  ↓
Click to view details
  ↓
Review application
  ↓
Make decision:
  ├─→ Approve:
  │     ↓
  │   User role changed to 'member'
  │     ↓
  │   Approval email sent
  │
  └─→ Reject:
        ↓
      Add rejection reason
        ↓
      Rejection email sent
```

**Technical Details:**
- Status workflow
- Email notifications
- Role upgrade automation
- Review notes storage

---

## Content Management System

### 24. Content Management

**Purpose**: Edit website content dynamically

**Features:**
- **Section-Based Editing:**
  - Hero section
  - About section
  - Features section
  - Contact info section
  - Footer section

- **Content Types:**
  - Text fields
  - Textarea fields
  - Rich text (future)
  - Image URLs
  - JSON objects
  - Arrays

- **Editing Interface:**
  - Sidebar navigation
  - Section selector
  - Form fields based on content type
  - Save button
  - Reset to default button
  - Preview (future)

**Sections:**

1. **Hero Section:**
   - Title
   - Subtitle
   - Description
   - Button text
   - Button link
   - Background image

2. **About Section:**
   - Title
   - Mission statement
   - Vision statement
   - History text

3. **Features Section:**
   - Section title
   - Feature items (array):
     - Icon name
     - Title
     - Description

4. **Contact Section:**
   - Title
   - Subtitle
   - Email
   - Address
   - Social media links (Twitter, LinkedIn, GitHub)

5. **Footer Section:**
   - Copyright text
   - Tagline
   - Quick links (comma-separated)

**Workflow:**
```
Access content management
  ↓
Select section from sidebar
  ↓
Edit content fields
  ↓
Save changes
  ↓
Content updated on website
  ↓
No code deployment needed
```

**Technical Details:**
- Real-time updates
- Version control (future)
- Preview before publish (future)
- Rollback capability (future)
- Multi-language support (future)

---

## Feature Workflows

### User Registration & Onboarding

```
1. Visit website
2. Click "Register"
3. Fill registration form
4. Email validation
5. Account created
6. Auto-login
7. Welcome message
8. Profile completion prompt
9. Explore features
```

### Event Creation & Publishing

```
Admin:
1. Login to admin panel
2. Navigate to Events
3. Click "Create Event"
4. Fill event details
5. Upload image
6. Set date and location
7. Add registration link
8. Mark as featured (optional)
9. Save event
10. Event published on website

User:
1. Browse events page
2. See new event
3. Click for details
4. Register via link
```

### Project Submission (Member)

```
Member:
1. Login
2. Navigate to Projects
3. Click "Submit Project"
4. Fill project details
5. Add team members
6. Add technologies
7. Submit for review

Admin:
1. View pending projects
2. Review details
3. Approve or request changes
4. If approved: Project published
```

### Join Request Processing

```
Applicant:
1. Fill join form
2. Submit application
3. Receive confirmation

Admin:
1. Notification of new request
2. Review application
3. Check qualifications
4. Make decision:
   
   If Approve:
   - Change user role to 'member'
   - Send approval email
   - Grant member access
   
   If Reject:
   - Add rejection reason
   - Send polite rejection email
```

### Content Update

```
Admin:
1. Login to admin panel
2. Navigate to Content Management
3. Select section (e.g., Hero)
4. Edit text/images
5. Preview changes (future)
6. Save
7. Changes live immediately
8. No deployment needed
```

---

## Future Feature Enhancements

### Planned Features

1. **User Features:**
   - Email verification
   - Password reset
   - Two-factor authentication
   - Profile pictures
   - Activity history
   - Notifications

2. **Member Features:**
   - Member dashboard
   - Project collaboration tools
   - Task management
   - File sharing
   - Team chat

3. **Admin Features:**
   - Analytics dashboard
   - Bulk operations
   - Data export
   - Backup/restore
   - Activity logs
   - User impersonation (for support)

4. **Content Features:**
   - Rich text editor
   - Image manager
   - File uploads
   - Version control
   - Preview mode
   - Scheduled publishing
   - Multi-language support

5. **AI Features:**
   - Medical image analysis demo
   - Healthcare chatbot
   - Prediction models
   - Data visualization
   - Interactive tutorials

6. **General Features:**
   - Newsletter system
   - Blog/news section
   - Resource library
   - Discussion forum
   - Mobile app
   - PWA support

---

**Last Updated:** January 25, 2026
