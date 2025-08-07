# MERN Project Setup

This project is structured with separate `frontend` (React + Vite) and `backend` (Node.js + Express + MongoDB) directories.

## Getting Started

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

### Environment Variables
- Both frontend and backend have `.env.development` and `.env.production` files.
- Update the MongoDB URIs and API URLs as needed for your environment.

## MongoDB
- The backend uses Mongoose to connect to MongoDB.
- For development, a local MongoDB instance is expected.
- For production, update the URI in `.env.production` with your production credentials.

## Scripts
- `npm run dev` (backend): Starts the backend with nodemon for hot-reloading.
- `npm run dev` (frontend): Starts the React development server.

## Features
- Modern, mobile-friendly UI built with React, Vite, and Tailwind CSS
- User authentication (register, login, profile management)
- Post, search, edit, and close transfer requests
- Real-time chat between users
- Contact pop-up to reveal phone/email of request posters
- Robust, visually attractive, and consistent design
- Secure handling of environment variables and secrets

## UI/UX
- Gradient backgrounds, animated pop-ups, and card layouts
- Responsive design for all devices
- Intuitive navigation and form validation
- Buttons and actions shown/hidden contextually (e.g., only non-owners see Contact/Chat)

## Authentication
- JWT-based authentication for secure login/register
- User profile management with editable fields

## Transfer Requests
- Raise new requests via pop-up form
- Edit own requests via pop-up form
- Close requests when resolved
- Filter/search requests by district, school, block
- Requests separated into 'Your Requests' and 'Other Open Requests'

## Contact Pop-up
- Contact button opens a full-screen pop-up with poster's phone/email
- Pop-up is visually prominent and covers the entire screen
- Only one pop-up is rendered at a time to prevent flickering

## Environment & Security
- Use `.env.development` and `.env.production` for secrets and config
- Never commit production secrets to version control
- Update API URLs and MongoDB URIs as needed
- Follow best practices for environment variable usage

---

For more details, see the code and configuration files in each directory.
