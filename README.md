# Addlife Physiotherapy — MERN Stack Web Application

Clean-sheet MERN stack implementation (**MongoDB, Express, React + Vite, Node.js**) featuring an interactive 9-region human skeleton explorer, joint-specific anatomical preview plates, clinic services, specialist team, and an appointment booking API.

## Project Structure

```
├── package.json                 # Root workspace scripts (dev, build, start)
├── client/                      # React + Vite frontend
│   ├── public/assets/           # Local anatomical, studio, and specialist images
│   └── src/
│       ├── components/          # Modular UI sections
│       ├── data/                # Region, treatment, and clinic catalogs
│       ├── services/api.js      # Frontend API client
│       └── styles/global.css    # Design tokens & layout styles
└── server/                      # Node.js + Express + Mongoose backend
    └── src/
        ├── config/db.js         # MongoDB connection with local JSON fallback
        ├── models/              # Mongoose Appointment schema
        ├── controllers/         # API controllers
        ├── routes/              # /api/health & /api/appointments
        └── middleware/          # Error handling
```

## Quick Start

```bash
npm run install:all
npm run dev
```

- **Frontend (Vite):** http://localhost:5173
- **Backend API (Express):** http://localhost:5000/api/health
- **Production Build:** `npm run build` followed by `npm start` (serves `client/dist` via Express on port `5000`).

> If MongoDB (`MONGODB_URI`, default `mongodb://127.0.0.1:27017/addlife_physio`) is not running locally, the Express server automatically persists appointments to `server/data/appointments.json` so demos never fail.
# AddLife
