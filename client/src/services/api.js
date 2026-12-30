export const CLINIC_WHATSAPP_NUMBER = '917735147178';
export const CLINIC_EMAIL = 'jyotirmaych@gmail.com';

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();

export function buildWhatsAppUrl(text) {
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(subject, body) {
  return `mailto:${CLINIC_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Formats an appointment or contact inquiry for WhatsApp + Email.
 */
export function formatAppointmentMessage(payload) {
  const lines = [
    `Hello Addlife Physiotherapy Clinic Balasore,`,
    ``,
    `*New ${payload.treatment === 'Contact Message' ? 'Clinic Inquiry' : 'Appointment Request'}*`,
    `Name: ${payload.patientName}`,
    `Phone: ${payload.phone}`,
  ];
  if (payload.email) lines.push(`Email: ${payload.email}`);
  if (payload.bodyPart && payload.bodyPart !== 'General Inquiry') {
    lines.push(`Body Region: ${payload.bodyPart}`);
  }
  if (payload.treatment && payload.treatment !== 'Contact Message') {
    lines.push(`Service: ${payload.treatment}`);
  }
  if (payload.specialist) lines.push(`Doctor Preference: ${payload.specialist}`);
  if (payload.appointmentDate) lines.push(`Preferred Date: ${payload.appointmentDate}`);
  if (payload.preferredTime) lines.push(`Preferred Time: ${payload.preferredTime}`);
  if (payload.message) lines.push(`Notes: ${payload.message}`);
  return lines.join('\n');
}

/**
 * Sends booking/inquiry via Web3Forms (if configured) or FormSubmit AJAX to jyotirmaych@gmail.com,
 * and always prepares a direct WhatsApp + mailto link so submissions work 100% on Vercel-only hosting.
 */
export async function submitClinicRequest(payload) {
  const subject =
    payload.treatment === 'Contact Message'
      ? `Addlife Physiotherapy Clinic Message from ${payload.patientName}`
      : `Addlife Physiotherapy Clinic Appointment: ${payload.patientName} (${payload.treatment})`;

  const formattedText = formatAppointmentMessage(payload);
  const whatsappUrl = buildWhatsAppUrl(formattedText);
  const mailtoUrl = buildMailtoUrl(subject, formattedText);
  const refId = `AL-${String(Date.now()).slice(-6)}`;

  let emailDelivered = false;

  try {
    if (WEB3FORMS_KEY) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: 'Addlife Physiotherapy Clinic Website',
          name: payload.patientName,
          phone: payload.phone,
          email: payload.email || 'no-email@addlifephysiotherapyclinic.com',
          body_region: payload.bodyPart || '',
          service: payload.treatment || '',
          doctor: payload.specialist || '',
          preferred_date: payload.appointmentDate || '',
          preferred_time: payload.preferredTime || '',
          message: payload.message || formattedText,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) emailDelivered = true;
    } else {
      const res = await fetch(`https://formsubmit.co/ajax/${CLINIC_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          Name: payload.patientName,
          Phone: payload.phone,
          Email: payload.email || 'Not provided',
          Body_Region: payload.bodyPart || 'Not specified',
          Service: payload.treatment || 'Not specified',
          Doctor: payload.specialist || 'First Available Specialist',
          Preferred_Date: payload.appointmentDate || 'Flexible',
          Preferred_Time: payload.preferredTime || 'Any slot',
          Notes: payload.message || 'None',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && (json.success === 'true' || json.success === true)) {
        emailDelivered = true;
      }
    }
  } catch {
    emailDelivered = false;
  }

  return {
    id: refId,
    emailDelivered,
    whatsappUrl,
    mailtoUrl,
  };
}

export function sendEmailCopyBackground(payload) {
  const subject =
    payload.treatment === 'Contact Message'
      ? `Addlife Physiotherapy Clinic Message from ${payload.patientName}`
      : `Addlife Physiotherapy Clinic Appointment: ${payload.patientName} (${payload.treatment})`;
  const formattedText = formatAppointmentMessage(payload);

  try {
    if (WEB3FORMS_KEY) {
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: 'Addlife Physiotherapy Clinic Website',
          name: payload.patientName,
          phone: payload.phone,
          email: payload.email || 'no-email@addlifephysiotherapyclinic.com',
          body_region: payload.bodyPart || '',
          service: payload.treatment || '',
          doctor: payload.specialist || '',
          preferred_date: payload.appointmentDate || '',
          preferred_time: payload.preferredTime || '',
          message: payload.message || formattedText,
        }),
      }).catch(() => {});
    } else {
      fetch(`https://formsubmit.co/ajax/${CLINIC_EMAIL}`, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          Name: payload.patientName,
          Phone: payload.phone,
          Email: payload.email || 'Not provided',
          Body_Region: payload.bodyPart || 'Not specified',
          Service: payload.treatment || 'Not specified',
          Doctor: payload.specialist || 'First Available Specialist',
          Preferred_Date: payload.appointmentDate || 'Flexible',
          Preferred_Time: payload.preferredTime || 'Any slot',
          Notes: payload.message || 'None',
        }),
      }).catch(() => {});
    }
  } catch {
    // Non-blocking background email backup
  }
}

// Keep backward-compatible named export
export const createAppointment = submitClinicRequest;
