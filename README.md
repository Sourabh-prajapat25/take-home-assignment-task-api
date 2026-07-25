# Task API – Take Home Assignment

## Overview

This repository contains my submission for the **Full Stack Developer Intern Take-Home Assignment**.

The project is a RESTful Task Manager API built with **Node.js** and **Express**. As part of the assignment, I analyzed the existing codebase, added automated tests, identified bugs, fixed one bug, and implemented a new API endpoint.

---

## Assignment Objectives Completed

- ✅ Read and understood an unfamiliar codebase
- ✅ Added Unit Tests using Jest
- ✅ Added Integration Tests using Supertest
- ✅ Achieved over **94% Test Coverage**
- ✅ Identified and documented multiple bugs
- ✅ Fixed the Pagination bug
- ✅ Implemented `PATCH /tasks/:id/assign`
- ✅ Added validation for the new endpoint
- ✅ Added documentation for design decisions

---

## Technology Stack

- Node.js
- Express.js
- Jest
- Supertest
- UUID

---

## Project Structure

```
Take-Home-Assignment-The-Untested-API/
│
├── task-api/
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.js
│   │
│   ├── tests/
│   │   ├── taskService.test.js
│   │   └── taskRoutes.test.js
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── jest.config.js
│   └── .gitignore
│
├── ASSIGNMENT.md
├── BUG_REPORT.md
├── DESIGN_DECISIONS.md
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/Sourabh-prajapat25/take-home-assignment-task-api/
```

Navigate to the project

```bash
cd Take-Home-Assignment-The-Untested-API/task-api
```

Install dependencies

```bash
npm install
```

---

## Run the Server

```bash
npm start
```

Server runs on

```
http://localhost:3000
```

---

## Running Tests

Execute all tests

```bash
npm test
```

Generate coverage report

```bash
npm run coverage
```

---

## Test Results

```
Test Suites : 2 passed
Tests       : 40 passed
Coverage    :
Statements  : 94.9%
Branches    : 85.5%
Functions   : 93.3%
Lines       : 94.4%
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks?status=todo` | Filter tasks |
| GET | `/tasks?page=1&limit=10` | Pagination |
| POST | `/tasks` | Create task |
| PUT | `/tasks/:id` | Update task |
| DELETE | `/tasks/:id` | Delete task |
| PATCH | `/tasks/:id/complete` | Mark task complete |
| GET | `/tasks/stats` | Task statistics |
| PATCH | `/tasks/:id/assign` | Assign task to a user |

---

## New Feature Implemented

### PATCH `/tasks/:id/assign`

Assigns a task to a user.

### Request

```http
PATCH /tasks/:id/assign
```

Request Body

```json
{
  "assignee": "John Doe"
}
```

### Success Response

```json
{
  "id": "...",
  "title": "Write Tests",
  "status": "todo",
  "priority": "medium",
  "assignee": "John Doe"
}
```

### Error Responses

**400 Bad Request**

```json
{
  "error": "assignee is required and must be a non-empty string"
}
```

**404 Not Found**

```json
{
  "error": "Task not found"
}
```

---

## Bug Fixed

### Pagination Bug

The original pagination implementation calculated the offset as:

```javascript
page * limit
```

This skipped the first page of results.

Updated implementation:

```javascript
(page - 1) * limit
```

This returns the correct records for each page.

Additional tests were added to verify the fix.

---

## Testing Strategy

The project includes:

- Unit Tests
- Integration Tests
- Happy Path Tests
- Validation Tests
- Error Handling Tests
- Edge Case Tests

---

## Additional Documentation

This repository also includes:

- `BUG_REPORT.md`
- `DESIGN_DECISIONS.md`

---

## Future Improvements

If this project were to move toward production, I would consider:

- Persistent database integration
- Authentication & authorization
- Request logging
- API versioning
- Rate limiting
- OpenAPI/Swagger documentation
- Docker support
- CI/CD pipeline

---

## Author

**Sourabh Prajapat**

Submission for the **Full Stack Developer Intern Take-Home Assignment**.
