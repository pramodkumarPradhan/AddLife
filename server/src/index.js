import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDatabase } from './config/db.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import clinicRoutes from './routes/clinicRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Support comma-separated CLIENT_URL origins (e.g. apex + www + preview URL)
const rawOrigins = (process.env.CLIENT_URL || '').trim();
const allowedOrigins = rawOrigins
  ? rawOrigins
      .split(',')
      .map((s) => s.trim().replace(/\/+$/, ''))
      .filter(Boolean)
  : null;

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || !allowedOrigins) return callback(null, true);
      const cleanOrigin = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(cleanOrigin) || cleanOrigin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);
app.use(express.json());

// API Routes
app.use('/api', clinicRoutes);
app.use('/api/appointments', appointmentRoutes);

// Serve built React frontend in single-server deployments when client/dist exists
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use(errorHandler);

async function start() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`[API] Addlife Healthcare server running on http://127.0.0.1:${PORT}`);
  });
}

start();
