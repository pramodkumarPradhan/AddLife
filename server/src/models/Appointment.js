import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    bodyPart: {
      type: String,
      required: [true, 'Body region is required'],
      trim: true,
    },
    treatment: {
      type: String,
      required: [true, 'Treatment focus is required'],
      trim: true,
    },
    appointmentDate: {
      type: String,
      required: [true, 'Preferred appointment date is required'],
      trim: true,
    },
    preferredTime: {
      type: String,
      trim: true,
      default: 'Morning (08:00 – 12:00)',
    },
    specialist: {
      type: String,
      trim: true,
      default: 'First Available Specialist',
    },
    message: {
      type: String,
      trim: true,
      default: '',
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
