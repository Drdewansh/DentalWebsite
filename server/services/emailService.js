import nodemailer from 'nodemailer';

const TIME_SLOT_LABELS = {
  '10:00-14:00': 'Morning (10:00 AM - 02:00 PM)',
  '16:00-19:00': 'Evening (04:00 PM - 07:00 PM)'
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getEmailCredentials() {
  const user = String(process.env.GMAIL_USER || '').trim();
  const appPassword = String(process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const doctorEmail = String(process.env.DOCTOR_EMAIL || user).trim();
  return { user, appPassword, doctorEmail };
}

/**
 * Returns true when Gmail SMTP credentials are present in environment variables.
 */
export function isEmailConfigured() {
  const { user, appPassword } = getEmailCredentials();
  return Boolean(user && appPassword);
}

function createGmailTransporter() {
  const { user, appPassword } = getEmailCredentials();
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass: appPassword
    }
  });
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTimeSlot(slot) {
  return TIME_SLOT_LABELS[slot] || slot || 'Not specified';
}

function isValidEmail(email) {
  return Boolean(email && EMAIL_PATTERN.test(String(email).trim()));
}

function buildDoctorEmailContent(appointment) {
  const safeName = escapeHtml(appointment.name);
  const safePhone = escapeHtml(appointment.phone);
  const safeEmail = appointment.email ? escapeHtml(appointment.email) : 'Not provided';
  const safeService = escapeHtml(appointment.serviceLabel || appointment.service || 'General Consultation');
  const safeDate = escapeHtml(appointment.preferredDate || 'Not specified');
  const safeSlot = escapeHtml(formatTimeSlot(appointment.timeSlot));
  const safeNotes = appointment.notes ? escapeHtml(appointment.notes) : 'None';
  const safeSource = escapeHtml(appointment.sourcePage || 'website');

  const text = [
    'New Appointment Request',
    '-----------------------',
    `Patient Name: ${appointment.name}`,
    `Phone: ${appointment.phone}`,
    `Email: ${appointment.email || 'Not provided'}`,
    `Treatment: ${appointment.serviceLabel || appointment.service || 'General Consultation'}`,
    `Preferred Date: ${appointment.preferredDate || 'Not specified'}`,
    `Preferred Slot: ${formatTimeSlot(appointment.timeSlot)}`,
    `Notes / Symptoms: ${appointment.notes || 'None'}`,
    `Submitted From: ${appointment.sourcePage || 'website'}`
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1f2937; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
      <div style="background: #0f3d3e; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Appointment Request</h2>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">Submitted via Dr. Aditi's Dental Clinic Website</p>
      </div>
      <div style="padding: 20px 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 150px; color: #4b5563;">Patient Name:</td>
            <td style="padding: 8px 0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Phone Number:</td>
            <td style="padding: 8px 0;"><a href="tel:${safePhone}" style="color: #0f3d3e; text-decoration: none;">${safePhone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Email:</td>
            <td style="padding: 8px 0;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Treatment Needed:</td>
            <td style="padding: 8px 0;">${safeService}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Preferred Date:</td>
            <td style="padding: 8px 0;">${safeDate}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Preferred Time Slot:</td>
            <td style="padding: 8px 0;">${safeSlot}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563; vertical-align: top;">Notes / Symptoms:</td>
            <td style="padding: 8px 0; white-space: pre-line;">${safeNotes}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Source Page:</td>
            <td style="padding: 8px 0;">${safeSource}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  return {
    subject: `New Appointment Request: ${appointment.name} (${appointment.preferredDate || 'Date TBD'})`,
    text,
    html
  };
}

function buildPatientConfirmationContent(appointment, siteConfig) {
  const footer = siteConfig?.footer || {};
  const clinicName = `${footer.clinicTitle || "Dr. Aditi's"} ${footer.clinicSubtitle || 'Dental & Maxillofacial Clinic'}`.trim();
  const clinicPhone = footer.phoneDisplay || '+91 92084 30808';
  const clinicAddress = footer.address || '2/457, Vivek Khand 2, Gomti Nagar, Lucknow';

  const safeName = escapeHtml(appointment.name);
  const safePhone = escapeHtml(appointment.phone);
  const safeService = escapeHtml(appointment.serviceLabel || appointment.service || 'General Consultation');
  const safeDate = escapeHtml(appointment.preferredDate || 'Not specified');
  const safeSlot = escapeHtml(formatTimeSlot(appointment.timeSlot));
  const safeClinicName = escapeHtml(clinicName);
  const safeClinicPhone = escapeHtml(clinicPhone);
  const safeClinicAddress = escapeHtml(clinicAddress);

  const text = [
    `Dear ${appointment.name},`,
    '',
    `Thank you for requesting an appointment with ${clinicName}.`,
    'We have received your request and our clinic coordinator will call you shortly to confirm your exact slot.',
    '',
    'Requested Appointment Summary:',
    `- Treatment: ${appointment.serviceLabel || appointment.service || 'General Consultation'}`,
    `- Preferred Date: ${appointment.preferredDate || 'Not specified'}`,
    `- Preferred Time Slot: ${formatTimeSlot(appointment.timeSlot)}`,
    `- Contact Number: ${appointment.phone}`,
    '',
    `If you need urgent assistance, please call us at ${clinicPhone}.`,
    `Address: ${clinicAddress}`,
    '',
    `Warm regards,`,
    clinicName
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1f2937; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
      <div style="background: #0f3d3e; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 20px;">Appointment Request Received</h2>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">${safeClinicName}</p>
      </div>
      <div style="padding: 20px 24px; line-height: 1.6; font-size: 14px;">
        <p style="margin-top: 0;">Dear <strong>${safeName}</strong>,</p>
        <p>Thank you for requesting an appointment with <strong>${safeClinicName}</strong>. Our clinic coordinator will call you on <strong>${safePhone}</strong> shortly to confirm your exact appointment timing.</p>
        <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 14px 16px; margin: 16px 0;">
          <p style="margin: 0 0 8px; font-weight: bold; color: #0f3d3e;">Your Request Summary</p>
          <p style="margin: 4px 0;"><strong>Treatment:</strong> ${safeService}</p>
          <p style="margin: 4px 0;"><strong>Preferred Date:</strong> ${safeDate}</p>
          <p style="margin: 4px 0;"><strong>Preferred Time Slot:</strong> ${safeSlot}</p>
        </div>
        <p style="margin-bottom: 4px;"><strong>Clinic Phone:</strong> ${safeClinicPhone}</p>
        <p style="margin-top: 0;"><strong>Clinic Address:</strong> ${safeClinicAddress}</p>
        <p style="margin-bottom: 0; color: #4b5563;">Warm regards,<br/>${safeClinicName}</p>
      </div>
    </div>
  `;

  return {
    subject: `Appointment Request Received — ${clinicName}`,
    text,
    html
  };
}

/**
 * Sends appointment notification email to the doctor and, if the patient
 * provided a valid email address, a confirmation email to the patient.
 * Failures are logged and returned without throwing so bookings are never lost.
 */
export async function sendAppointmentEmails(appointment, siteConfig = null) {
  if (!isEmailConfigured()) {
    console.warn('Email notification skipped: GMAIL_USER or GMAIL_APP_PASSWORD is not configured in .env.');
    return { configured: false, doctorSent: false, patientSent: false };
  }

  const { user, doctorEmail } = getEmailCredentials();
  const transporter = createGmailTransporter();
  const clinicTitle = siteConfig?.footer?.clinicTitle || "Dr. Aditi's";
  const fromHeader = `"${clinicTitle} Dental Clinic" <${user}>`;

  const patientEmail = isValidEmail(appointment.email) ? String(appointment.email).trim() : '';
  const doctorContent = buildDoctorEmailContent(appointment);

  const tasks = [
    {
      target: 'doctor',
      promise: transporter.sendMail({
        from: fromHeader,
        to: doctorEmail,
        ...(patientEmail ? { replyTo: patientEmail } : {}),
        subject: doctorContent.subject,
        text: doctorContent.text,
        html: doctorContent.html
      })
    }
  ];

  if (patientEmail) {
    const patientContent = buildPatientConfirmationContent(appointment, siteConfig);
    tasks.push({
      target: 'patient',
      promise: transporter.sendMail({
        from: fromHeader,
        to: patientEmail,
        replyTo: doctorEmail,
        subject: patientContent.subject,
        text: patientContent.text,
        html: patientContent.html
      })
    });
  }

  const settled = await Promise.allSettled(tasks.map((t) => t.promise));
  const result = { configured: true, doctorSent: false, patientSent: false };

  settled.forEach((outcome, index) => {
    const target = tasks[index].target;
    if (outcome.status === 'fulfilled') {
      if (target === 'doctor') result.doctorSent = true;
      if (target === 'patient') result.patientSent = true;
    } else {
      console.error(`Failed to send ${target} appointment email:`, outcome.reason?.message || outcome.reason);
    }
  });

  return result;
}
