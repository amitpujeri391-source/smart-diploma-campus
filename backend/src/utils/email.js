import { Resend } from 'resend';
import { prisma } from '../index.js';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const emailTemplates = {
  ABSENCE_ALERT: (studentName, date) => ({
    subject: `Absence Alert - ${studentName}`,
    html: `<p>Your child ${studentName} was marked absent on ${date}.</p>`
  }),
  LOW_ATTENDANCE: (studentName, attendance) => ({
    subject: `Low Attendance Warning - ${studentName}`,
    html: `<p>Your child ${studentName} has low attendance of ${attendance}%. Please ensure regular class attendance.</p>`
  }),
  LOW_MARKS: (studentName, subject, marks) => ({
    subject: `Low Marks Notification - ${studentName}`,
    html: `<p>Your child ${studentName} scored ${marks} in ${subject}. Please review and improve performance.</p>`
  }),
  ASSIGNMENT_REMINDER: (studentName, assignment, dueDate) => ({
    subject: `Assignment Reminder - ${assignment}`,
    html: `<p>Hi ${studentName}, reminder to submit your assignment "${assignment}" by ${dueDate}.</p>`
  }),
  EXAM_RESULT: (studentName, examName, marks, total) => ({
    subject: `Exam Result - ${examName}`,
    html: `<p>Hi ${studentName}, your exam result for ${examName} is ${marks}/${total}.</p>`
  }),
  EXAM_TIMETABLE: (studentName, examDetails) => ({
    subject: `Exam Timetable`,
    html: `<p>Hi ${studentName}, your exam timetable is ready. Please check the portal for details.</p>`
  }),
  ANNOUNCEMENT: (title, content) => ({
    subject: `College Announcement - ${title}`,
    html: `<p>${content}</p>`
  }),
  ACHIEVEMENT: (studentName, achievement) => ({
    subject: `Achievement - ${studentName}`,
    html: `<p>Congratulations ${studentName}! You have achieved: ${achievement}</p>`
  })
};

export const sendEmail = async (to, emailType, data) => {
  try {
    if (!resend) {
      console.warn(`Email service not configured (${emailType}). Logging to database only.`);
      await logEmail(to, emailType, 'PENDING', data, 'Email service not configured');
      return { success: false, message: 'Email service not configured' };
    }

    const template = emailTemplates[emailType];
    if (!template) {
      throw new Error(`Unknown email type: ${emailType}`);
    }

    const { subject, html } = template(...data);

    const response = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'noreply@smartdiploma.com',
      to,
      subject,
      html
    });

    await logEmail(to, emailType, 'SENT', data, null, response.id);
    return { success: true, id: response.id };
  } catch (error) {
    console.error('Email sending error:', error.message);
    await logEmail(to, emailType, 'FAILED', data, error.message);
    return { success: false, error: error.message };
  }
};

export const logEmail = async (to, emailType, status, data, errorMessage = null, resendId = null) => {
  try {
    await prisma.emailLog.create({
      data: {
        recipientEmail: to,
        subject: emailType,
        emailType,
        status,
        errorMessage,
        relatedData: JSON.stringify(data)
      }
    });
  } catch (error) {
    console.error('Failed to log email:', error.message);
  }
};
