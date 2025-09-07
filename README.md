Next-Gen Lead Capture - Full Stack Assessment

Setup

Backend
1) cd backend
2) Copy .env.example to .env and set values
3) npm install
4) npm start

Frontend
1) cd frontend
2) Create .env and set REACT_APP_API_BASE=http://localhost:5000/api and optional REACT_APP_ADMIN_USER/REACT_APP_ADMIN_PASS
3) npm install
4) npm start

Admin Panel
Open http://localhost:3000/admin. Uses Basic Auth header with credentials from env.

API
POST /api/leads { name, email, company?, mobile?, message? }
GET /api/leads (basic auth)
DELETE /api/leads/:id (basic auth)


