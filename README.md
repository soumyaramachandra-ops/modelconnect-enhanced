# ModelConnect

A premium modeling learning and hiring platform with a Vite/React frontend and an Express/MongoDB backend.

## What was improved
- Fixed backend startup/env loading reliability.
- Added clearer login network errors for the old “Failed to fetch” issue.
- Added role-based routing after sign-in:
  - models -> `/learn`
  - clients -> `/client-portal`
- Added protected model learning center with structured lesson topics.
- Added backend learning API and topic-based YouTube resources.
- Added a polished client hiring portal page.
- Added safer backend startup messages for port conflicts.

## Demo accounts
- Model: `demo@modelconnect.com` / `password123`
- Client: `client@modelconnect.com` / `password123`

## Frontend setup
```bash
npm install
npm run dev:frontend
```
Frontend runs on `http://localhost:8081`

## Backend setup
```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`

Health check:
```txt
http://localhost:5000/api/health
```

## Quick local flow
1. Start backend first.
2. Open `http://localhost:5000/api/health` and confirm it responds.
3. Start frontend.
4. Sign in with a demo account.
5. Models land on `/learn`; clients land on `/client-portal`.

## Environment files
### Root `.env`
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend `.env`
```env
PORT=5000
JWT_SECRET=modelconnect_local_dev_secret_change_me
CLIENT_URL=http://localhost:8081,http://localhost:8080,http://127.0.0.1:8081,http://127.0.0.1:8080
USE_MEMORY_DB=true
# MONGODB_URI=mongodb://127.0.0.1:27017/modelconnect
```

## MongoDB option
For local MongoDB or Atlas:
- set `USE_MEMORY_DB=false`
- set `MONGODB_URI` to your database connection string
- run `npm run seed` inside `backend` if you want seeded Mongo data

## Deployment notes
- Frontend can be deployed to Vercel or Netlify.
- Backend can be deployed to Render or Railway.
- Set `VITE_API_URL` to your deployed backend API URL.
- Set `CLIENT_URL` in backend to your deployed frontend origin.
