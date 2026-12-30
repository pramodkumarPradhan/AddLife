import { getDbState } from '../config/db.js';

export function getHealth(_req, res) {
  res.json({
    status: 'ok',
    service: 'Addlife Physiotherapy API',
    database: getDbState(),
    timestamp: new Date().toISOString(),
  });
}
