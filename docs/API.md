# API Documentation

Complete API reference for the Med AI Club backend.

## Base URL

```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication

Most endpoints require authentication using JWT (JSON Web Token).

### Headers

```http
Authorization: Bearer <token>
Content-Type: application/json
```

### Token Response Format

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "User Name",
      "email": "user@example.com",
      "role": "user"
    }
  }
}
```

## Response Format

### Success Response

```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional success message"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

## Authentication Endpoints

### Register User

```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123!",
  "phone": "1234567890"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "token": "jwt_token_here",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true
    }
  }
}
```

### Login

```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "Password123!"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "token": "jwt_token_here",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### Get Current User

```http
GET /api/auth/me
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Update Profile

```http
PUT /api/auth/profile
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "9876543210"
}
```

**Response:** `200 OK`

### Change Password

```http
PUT /api/auth/password
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword123!"
}
```

**Response:** `200 OK`

## User Management (Admin Only)

### Get All Users

```http
GET /api/users?page=1&limit=10&search=john&role=user&status=active
```

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `search` (string): Search by name or email
- `role` (string): Filter by role (user/member/admin)
- `status` (string): Filter by status (active/inactive)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pages": 5,
    "total": 50
  }
}
```

### Get Single User

```http
GET /api/users/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Update User Role

```http
PUT /api/users/:id/role
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "role": "member"
}
```

**Response:** `200 OK`

### Toggle User Status

```http
PUT /api/users/:id/status
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Delete User

```http
DELETE /api/users/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

## Team Members

### Get All Team Members

```http
GET /api/team?category=core&isActive=true
```

**Query Parameters:**
- `category` (string): Filter by category (faculty/core/member)
- `isActive` (boolean): Filter by active status

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "team_id",
      "name": "Dr. Sarah Johnson",
      "role": "Faculty Advisor",
      "category": "faculty",
      "bio": "Professor of Computer Science...",
      "image": "image_url",
      "email": "sarah.johnson@university.edu",
      "linkedin": "linkedin_url",
      "github": "github_url",
      "order": 1,
      "isActive": true
    }
  ]
}
```

### Get Single Team Member

```http
GET /api/team/:id
```

**Response:** `200 OK`

### Create Team Member (Admin)

```http
POST /api/team
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "Dr. Sarah Johnson",
  "role": "Faculty Advisor",
  "category": "faculty",
  "bio": "Professor of Computer Science...",
  "image": "image_url",
  "email": "sarah.johnson@university.edu",
  "linkedin": "linkedin_url",
  "order": 1
}
```

**Response:** `201 Created`

### Update Team Member (Admin)

```http
PUT /api/team/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:** Same as create

**Response:** `200 OK`

### Delete Team Member (Admin)

```http
DELETE /api/team/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Reorder Team Members (Admin)

```http
PUT /api/team/reorder
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "members": [
    { "id": "member_id_1", "order": 1 },
    { "id": "member_id_2", "order": 2 }
  ]
}
```

**Response:** `200 OK`

## Events

### Get All Events

```http
GET /api/events?page=1&limit=10&category=workshop&upcoming=true&featured=true&search=AI
```

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page
- `category` (string): Filter by category (workshop/seminar/hackathon/meetup)
- `upcoming` (boolean): Filter upcoming events
- `featured` (boolean): Filter featured events
- `search` (string): Search in title and description

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "event_id",
      "title": "AI in Healthcare Workshop",
      "description": "Full description...",
      "shortDescription": "Short description...",
      "date": "2026-02-15T00:00:00.000Z",
      "endDate": "2026-02-15T00:00:00.000Z",
      "time": "10:00 AM - 4:00 PM",
      "location": "Engineering Building, Room 302",
      "image": "image_url",
      "category": "workshop",
      "registrationLink": "registration_url",
      "isFeatured": true,
      "isActive": true,
      "createdBy": "user_id"
    }
  ],
  "pagination": {
    "page": 1,
    "pages": 3,
    "total": 25
  }
}
```

### Get Single Event

```http
GET /api/events/:id
```

**Response:** `200 OK`

### Create Event (Admin)

```http
POST /api/events
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "title": "AI in Healthcare Workshop",
  "description": "Full description...",
  "shortDescription": "Short description...",
  "date": "2026-02-15",
  "time": "10:00 AM - 4:00 PM",
  "location": "Engineering Building, Room 302",
  "image": "image_url",
  "category": "workshop",
  "registrationLink": "registration_url",
  "isFeatured": true
}
```

**Response:** `201 Created`

### Update Event (Admin)

```http
PUT /api/events/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:** Same as create

**Response:** `200 OK`

### Delete Event (Admin)

```http
DELETE /api/events/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Toggle Featured Status (Admin)

```http
PUT /api/events/:id/featured
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

## Projects

### Get All Projects

```http
GET /api/projects?page=1&limit=10&status=in-progress&featured=true&search=AI&tags=ML,Healthcare
```

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page
- `status` (string): Filter by status (planning/in-progress/completed)
- `featured` (boolean): Filter featured projects
- `search` (string): Search in title and description
- `tags` (string): Comma-separated tags

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "project_id",
      "title": "MedScan AI",
      "description": "Full description...",
      "shortDescription": "Short description...",
      "image": "image_url",
      "tags": ["AI", "Healthcare", "Computer Vision"],
      "technologies": ["Python", "TensorFlow", "React"],
      "githubLink": "github_url",
      "demoLink": "demo_url",
      "status": "in-progress",
      "isFeatured": true,
      "teamMembers": [
        { "name": "Emily Rodriguez", "role": "Project Lead" }
      ],
      "isActive": true
    }
  ],
  "pagination": {
    "page": 1,
    "pages": 2,
    "total": 15
  }
}
```

### Get Single Project

```http
GET /api/projects/:id
```

**Response:** `200 OK`

### Create Project (Admin/Member)

```http
POST /api/projects
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "MedScan AI",
  "description": "Full description...",
  "shortDescription": "Short description...",
  "image": "image_url",
  "tags": ["AI", "Healthcare"],
  "technologies": ["Python", "TensorFlow"],
  "githubLink": "github_url",
  "status": "in-progress",
  "teamMembers": [
    { "name": "Emily Rodriguez", "role": "Project Lead" }
  ]
}
```

**Response:** `201 Created`

### Update Project (Admin/Creator)

```http
PUT /api/projects/:id
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:** Same as create

**Response:** `200 OK`

### Delete Project (Admin)

```http
DELETE /api/projects/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Toggle Featured Status (Admin)

```http
PUT /api/projects/:id/featured
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

## Contact Messages

### Submit Contact Form

```http
POST /api/contact
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Question about membership",
  "message": "I would like to know more about..."
}
```

**Response:** `201 Created`

### Get All Contact Messages (Admin)

```http
GET /api/contact?page=1&limit=10&status=unread&search=membership
```

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page
- `status` (string): Filter by status (unread/read/replied)
- `search` (string): Search in name, email, subject, message

**Response:** `200 OK`

### Get Single Contact Message (Admin)

```http
GET /api/contact/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Update Contact Status (Admin)

```http
PUT /api/contact/:id/status
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "status": "read"
}
```

**Response:** `200 OK`

### Reply to Contact (Admin)

```http
PUT /api/contact/:id/reply
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "reply": "Thank you for your interest..."
}
```

**Response:** `200 OK`

### Delete Contact Message (Admin)

```http
DELETE /api/contact/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

## Join Requests

### Submit Join Request

```http
POST /api/join
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "year": "3rd Year",
  "major": "Computer Science",
  "interests": "Machine Learning, Healthcare AI",
  "experience": "Completed ML course, worked on personal projects...",
  "why": "I am passionate about applying AI to healthcare..."
}
```

**Response:** `201 Created`

### Get All Join Requests (Admin)

```http
GET /api/join?page=1&limit=10&status=pending&search=john
```

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page
- `status` (string): Filter by status (pending/approved/rejected)
- `search` (string): Search in name, email, major

**Response:** `200 OK`

### Get Single Join Request (Admin)

```http
GET /api/join/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Update Join Request Status (Admin)

```http
PUT /api/join/:id/status
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "status": "approved",
  "notes": "Strong background in ML. Approved for membership."
}
```

**Response:** `200 OK`

### Delete Join Request (Admin)

```http
DELETE /api/join/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

## Content Management

### Get All Content (Admin)

```http
GET /api/content
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "content_id",
      "section": "hero",
      "content": {
        "title": "Welcome to Med AI Club",
        "subtitle": "Bridging Medicine and AI"
      },
      "type": "page",
      "isActive": true
    }
  ]
}
```

### Get Content by ID (Admin)

```http
GET /api/content/item/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Create Content (Admin)

```http
POST /api/content
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "section": "hero",
  "content": {
    "title": "Welcome to Med AI Club",
    "subtitle": "Bridging Medicine and AI"
  },
  "type": "page",
  "isActive": true
}
```

**Response:** `201 Created`

### Update Content by ID (Admin)

```http
PUT /api/content/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "content": {
    "title": "Updated Title"
  }
}
```

**Response:** `200 OK`

### Delete Content (Admin)

```http
DELETE /api/content/:id
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Get Page Content (Public)

```http
GET /api/content/page/:page?section=hero
```

**Query Parameters:**
- `section` (string): Optional section filter

**Response:** `200 OK`

## Statistics

### Get Stats

```http
GET /api/content/stats
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "key": "members",
      "value": 25,
      "label": "Team Members",
      "icon": "users",
      "order": 1
    }
  ]
}
```

### Update Stat (Admin)

```http
PUT /api/content/stats/:key
```

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "value": 30,
  "label": "Team Members",
  "icon": "users",
  "order": 1
}
```

**Response:** `200 OK`

### Refresh Stats from Database (Admin)

```http
POST /api/content/stats/refresh
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Get Admin Dashboard Summary (Admin)

```http
GET /api/content/admin/dashboard
```

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "users": 50,
    "teamMembers": 25,
    "events": {
      "total": 15,
      "upcoming": 5
    },
    "projects": 10,
    "joinRequests": {
      "pending": 8
    },
    "contacts": {
      "unread": 12
    }
  }
}
```

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid request data |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error - Server error |

## Rate Limiting

API requests are limited to:
- 100 requests per 15 minutes per IP for public endpoints
- 1000 requests per 15 minutes per user for authenticated endpoints

## Pagination

Paginated endpoints return:

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "pages": 10,
    "total": 100,
    "limit": 10
  }
}
```

## Filtering & Searching

Most list endpoints support:
- `search` - Full-text search
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- Additional filters specific to each resource

## Best Practices

1. **Always include Authorization header** for protected endpoints
2. **Handle errors gracefully** - Check `success` field
3. **Use pagination** for large datasets
4. **Cache responses** when appropriate
5. **Validate input** before sending requests
6. **Use HTTPS** in production
7. **Store tokens securely** - Never in localStorage for sensitive apps
8. **Implement token refresh** for long-lived sessions
9. **Rate limit your requests** - Respect API limits
10. **Log errors** for debugging

---

**Last Updated:** January 25, 2026
