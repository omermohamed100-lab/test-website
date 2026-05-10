# EGSOM API Documentation

This document describes the backend API routes available for the EGSOM application. All routes are prefixed with `/api`.

## Authentication

### `POST /api/auth/login`
Authenticates an admin user and sets an HTTP-only JWT cookie.
- **Body**: `{ "email": "admin@egsom.org", "password": "password" }`
- **Response (200)**: `{ "success": true, "user": { "id": "...", "name": "...", "email": "..." } }`
- **Response (401)**: `{ "error": "Invalid credentials" }`

### `GET /api/auth/me`
Retrieves the currently authenticated user based on the JWT cookie.
- **Response (200)**: `{ "user": { "id": "...", "name": "...", "email": "...", "role": "admin" } }`
- **Response (401)**: `{ "error": "Unauthorized" }`

## Public Endpoints

### `POST /api/contact`
Submits a contact form and sends an email notification.
- **Body**: `{ "name": "John Doe", "email": "john@example.com", "message": "..." }`
- **Response (201)**: `{ "success": true, "id": "..." }`

### `GET /api/courses`
Retrieves a list of all active courses.
- **Response (200)**: `[ { "id": "...", "title": "...", ... } ]`

### `GET /api/settings`
Retrieves global site settings (contact info, social links).
- **Response (200)**: `{ "id": "global", "phone": "...", "email": "...", ... }`

## Protected Endpoints (Requires Authentication)

### `POST /api/courses`
Creates a new course.
- **Body**: Course object
- **Response (201)**: Created course object

### `PUT /api/courses/[id]`
Updates an existing course.
- **Body**: Partial course object
- **Response (200)**: Updated course object

### `DELETE /api/courses/[id]`
Deletes a course.
- **Response (200)**: `{ "success": true }`

### `PUT /api/settings`
Updates global site settings.
- **Body**: Partial settings object
- **Response (200)**: Updated settings object
