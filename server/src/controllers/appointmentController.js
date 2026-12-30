import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import Appointment from '../models/Appointment.js';
import { getDbState } from '../config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FALLBACK_FILE = path.resolve(__dirname, '../../data/appointments.json');

async function readFallbackAppointments() {
  try {
    const raw = await fs.readFile(FALLBACK_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeFallbackAppointments(items) {
  await fs.mkdir(path.dirname(FALLBACK_FILE), { recursive: true });
  await fs.writeFile(FALLBACK_FILE, JSON.stringify(items, null, 2), 'utf-8');
}

export async function createAppointment(req, res, next) {
  try {
    const {
      patientName,
      phone,
      bodyPart,
      treatment,
      appointmentDate,
      preferredTime = 'Morning (08:00 – 12:00)',
      specialist = 'First Available Specialist',
      message = '',
    } = req.body || {};

    if (!patientName?.trim() || !phone?.trim() || !bodyPart?.trim() || !treatment?.trim() || !appointmentDate?.trim()) {
      return res.status(400).json({
        error: 'Please provide patient name, phone number, body region, treatment focus, and preferred date.',
      });
    }

    const payload = {
      patientName: patientName.trim(),
      phone: phone.trim(),
      bodyPart: bodyPart.trim(),
      treatment: treatment.trim(),
      appointmentDate: appointmentDate.trim(),
      preferredTime: String(preferredTime || 'Morning (08:00 – 12:00)').trim(),
      specialist: String(specialist || 'First Available Specialist').trim(),
      message: String(message || '').trim(),
      status: 'pending',
    };

    const db = getDbState();

    if (db.connected) {
      const created = await Appointment.create(payload);
      return res.status(201).json({ appointment: created, storageMode: db.mode });
    }

    const items = await readFallbackAppointments();
    const record = {
      _id: `apt_${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    items.unshift(record);
    await writeFallbackAppointments(items);

    return res.status(201).json({ appointment: record, storageMode: db.mode });
  } catch (err) {
    return next(err);
  }
}

export async function getAppointments(_req, res, next) {
  try {
    const db = getDbState();

    if (db.connected) {
      const list = await Appointment.find().sort({ createdAt: -1 }).limit(50).lean();
      return res.json({ appointments: list, storageMode: db.mode });
    }

    const items = await readFallbackAppointments();
    return res.json({ appointments: items.slice(0, 50), storageMode: db.mode });
  } catch (err) {
    return next(err);
  }
}

export async function updateAppointmentStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body || {};
    const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid appointment status.' });
    }

    const db = getDbState();

    if (db.connected) {
      const updated = await Appointment.findByIdAndUpdate(id, { status }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Appointment not found.' });
      return res.json({ appointment: updated, storageMode: db.mode });
    }

    const items = await readFallbackAppointments();
    const idx = items.findIndex((item) => item._id === id);
    if (idx === -1) return res.status(404).json({ error: 'Appointment not found.' });

    items[idx] = { ...items[idx], status, updatedAt: new Date().toISOString() };
    await writeFallbackAppointments(items);
    return res.json({ appointment: items[idx], storageMode: db.mode });
  } catch (err) {
    return next(err);
  }
}
