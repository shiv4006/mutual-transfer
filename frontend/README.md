# React + Vite + Tailwind CSS

This frontend is part of a MERN stack platform for Bihar government teacher mutual transfer.

## Features
- Modern, mobile-friendly UI with Tailwind CSS
- User authentication and profile management
- Post, search, edit, and close transfer requests
- Real-time chat and contact pop-up for phone/email
- Visually attractive, robust, and consistent design

## Getting Started
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Configure environment variables in `.env.development` and `.env.production`.
   - Set `VITE_API_URL` to your backend API endpoint.

## Environment & Security
- Never commit production secrets to version control.
- Follow best practices for environment variable usage.

---

For backend setup and more details, see the main project README.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
