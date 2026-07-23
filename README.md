# Task Manager Backend

Production-ready REST API backend for the React Native Task Manager application.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Validation**: Zod
- **Architecture**: Clean Architecture (Controllers → Services → Database)

## Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB connection string (local or Atlas)

## Environment Setup

1. Copy the example environment file (or update existing .env):

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://your_connection_string
```

For MongoDB Atlas:
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string from "Connect" → "Drivers"
- Replace password placeholder in the URI

For local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/task-manager
```

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The server will start at `http://localhost:5000` and connect to MongoDB.

## Build

```bash
npm run build
```

Start the production build:

```bash
npm start
```

## API Endpoints

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/categories` | Get all categories |
| GET | `/api/v1/categories/:id` | Get category by ID |
| POST | `/api/v1/categories` | Create a new category |
| PUT | `/api/v1/categories/:id` | Update a category |
| DELETE | `/api/v1/categories/:id` | Delete a category |

#### Request/Response Examples

**POST /api/v1/categories**
```json
// Request
{
  "name": "Shopping"
}

// Response (201)
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Shopping",
    "created_at": "2025-07-24T10:00:00.000Z"
  }
}
```

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/tasks` | Get all tasks (with filters) |
| GET | `/api/v1/tasks/:id` | Get task by ID |
| POST | `/api/v1/tasks` | Create a new task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| PATCH | `/api/v1/tasks/:id/status` | Update task status only |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

#### Query Parameters (GET /tasks)

| Parameter | Type | Description |
|-----------|------|-------------|
| `category` | string | Filter by category ID |
| `status` | string | Filter by status (Open/Done) |
| `search` | string | Search in title and description |
| `sortBy` | string | Sort field (due_date, created_at, title) |
| `order` | string | Sort order (asc, desc) |

#### Examples

```bash
# Get all open tasks
GET /api/v1/tasks?status=Open

# Get tasks for category, sorted by due date
GET /api/v1/tasks?category=507f1f77bcf86cd799439011&sortBy=due_date&order=asc

# Search tasks
GET /api/v1/tasks?search=meeting
```

#### Request/Response Examples

**POST /api/v1/tasks**
```json
// Request
{
  "title": "Complete Project",
  "description": "Finish the React Native app",
  "category_id": "507f1f77bcf86cd799439011",
  "status": "Open",
  "due_date": "2025-07-30T10:00:00.000Z"
}

// Response (201)
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "title": "Complete Project",
    "description": "Finish the React Native app",
    "category_id": "507f1f77bcf86cd799439011",
    "status": "Open",
    "due_date": "2025-07-30T10:00:00.000Z",
    "created_at": "2025-07-24T10:00:00.000Z",
    "updated_at": "2025-07-24T10:00:00.000Z"
  }
}
```

**PATCH /api/v1/tasks/:id/status**
```json
// Request
{
  "status": "Done"
}

// Response (200)
{
  "success": true,
  "message": "Task status updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "title": "Complete Project",
    "status": "Done",
    ...
  }
}
```

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "message": "Operation description",
  "data": { ... },
  "errors": null,
  "meta": { ... } // Optional, for pagination
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error description",
  "data": null,
  "errors": { ... } // Optional validation errors
}
```

## Error Handling

- **400** - Bad Request (validation errors)
- **404** - Not Found (resource doesn't exist)
- **409** - Conflict (e.g., duplicate category name)
- **500** - Internal Server Error

## Validation Rules

### Task
- `title`: Required, max 200 characters
- `description`: Optional, max 1000 characters
- `category_id`: Required, must exist in database
- `status`: Must be "Open" or "Done"
- `due_date`: Required, valid ISO date string

### Category
- `name`: Required, max 100 characters, unique

## Important Notes

1. **Starred is local-only**: The `isStarred` field is handled entirely on the frontend and is NOT stored in the database.

2. **No authentication**: This backend does NOT implement authentication as per requirements. The frontend uses local mock data with placeholder sync UI.

3. **CORS**: Configured to allow all origins in development. Update for production.

## Project Structure

```
src/
├── config/          # Environment and database config
├── constants/       # HTTP status codes, messages
├── controllers/     # HTTP request handlers
├── interfaces/      # TypeScript interfaces
├── middleware/      # Error handling, rate limiting
├── routes/          # Express routers
├── services/        # Business logic (Mongoose models here)
├── types/           # TypeScript types
├── utils/           # Helpers (ApiError, response)
├── validators/      # Zod schemas
├── app.ts           # Express app setup
└── server.ts        # Server entry point
```

## Seed Data

After starting the server, you can manually create categories and tasks via the API:

```bash
# Create categories
curl -X POST http://localhost:5000/api/v1/categories -H "Content-Type: application/json" -d '{"name":"Work"}'
curl -X POST http://localhost:5000/api/v1/categories -H "Content-Type: application/json" -d '{"name":"Personal"}'
curl -X POST http://localhost:5000/api/v1/categories -H "Content-Type: application/json" -d '{"name":"Study"}'

# Then create tasks using the category IDs returned
```

## License

ISC