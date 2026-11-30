# School Management System — MERN Starter

A runnable local full-stack foundation for a multi-role school management system.

## Requirements
- Node.js 20+ and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code

## Run locally
1. Open this folder in VS Code.
2. In the integrated terminal:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```
   On Windows PowerShell use:
   ```powershell
   Copy-Item server/.env.example server/.env
   Copy-Item client/.env.example client/.env
   ```
3. Edit `server/.env`: set a long random `JWT_SECRET`, `MONGODB_URI`, and optionally `GEMINI_API_KEY`.
4. Install and seed:
   ```bash
   cd server
   npm install
   npm run seed
   npm run dev
   ```
5. Open a second terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
6. Visit http://localhost:5173

Demo accounts (password for all: `School@123`):
- admin@school.local
- teacher@school.local
- student@school.local
- parent@school.local

Backend: http://localhost:5000/api/health

## Important
This is a runnable MVP foundation, not a production-certified school ERP. Authentication, RBAC, sample CRUD resources, attendance/fees, dashboards, and Gemini-backed AI endpoints are included. Production deployment still requires thorough testing, audit/logging, backups, file storage, payment gateway integration, privacy/legal review, and completion of the detailed workflows described in the project brief.

## Common fixes
- MongoDB connection error: ensure MongoDB service is running and `MONGODB_URI` is correct.
- Missing env error: copy `.env.example` to `.env`; restart the backend after edits.
- CORS error: set `CLIENT_URL=http://localhost:5173` in server `.env`.
- Port in use: change `PORT` in server `.env` or stop the process using that port.
- `npm` not found: install Node.js LTS, restart VS Code, then run `node -v` and `npm -v`.
