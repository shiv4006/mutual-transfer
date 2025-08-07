# Backend (Node.js + Express + MongoDB)

This backend powers the MERN stack platform for Bihar government teacher mutual transfer.

## Features
- RESTful API for transfer requests, user authentication, and chat
- Mongoose models for MongoDB integration
- Secure JWT-based authentication
- Endpoints for posting, editing, closing, and contacting transfer requests
- Environment variable support for development and production

## Getting Started
1. Install dependencies:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
2. Configure environment variables in `.env.development` and `.env.production`.
   - Set `MONGODB_URI` and other secrets as needed.

## Environment & Security
- Never commit production secrets to version control.
- Use `.env` files for sensitive configuration.
- Update MongoDB URIs and API URLs for your environment.

---

For frontend setup and more details, see the main project README.
