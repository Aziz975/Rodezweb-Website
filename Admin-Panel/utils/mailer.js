import nodemailer from 'nodemailer';
import env from '../config/env.js';

// Created on first use. Without SMTP_HOST in .env nothing is sent.
let transport = null;
const getTransport = () => {
  transport ??= nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465, // 587 starts plain and upgrades with STARTTLS
    auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.password } : undefined,
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 30000,
  });
  return transport;
};

// Emails one contact form message to the team. Returns true when the mail server accepted it.
export async function sendContactEmail({ name, email, service, title, message }) {
  if (!env.smtp.host) {
    console.warn('[mail] SMTP_HOST is not set in .env, so the contact message was saved but not emailed.');
    return false;
  }
  try {
    await getTransport().sendMail({
      from: { name: 'Rodez Web Website', address: env.smtp.from },
      to: env.contactEmail,
      replyTo: { name, address: email }, // "Reply" answers the visitor
      subject: `Website enquiry (${service}): ${title}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\nTitle: ${title}\n\n${message}\n`,
    });
    return true;
  } catch (err) {
    console.error('[mail] Contact message could not be emailed:', err.message);
    return false;
  }
}
