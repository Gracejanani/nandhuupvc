require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// API Routes
// ============================================================

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;

    // Validate required fields
    if (!name || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone and message are required.'
      });
    }

    // Option 1: Log to console (always works)
    console.log('--- NEW ENQUIRY ---');
    console.log(`Name:    ${name}`);
    console.log(`Phone:   ${phone}`);
    console.log(`Email:   ${email || 'N/A'}`);
    console.log(`Service: ${service || 'General'}`);
    console.log(`Message: ${message}`);
    console.log(`Time:    ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`);
    console.log('-------------------');

    // Option 2: Send email notification (configure .env for this)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Nandhu PVC Works Website" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
        subject: `New Enquiry from ${name} - ${service || 'General'}`,
        html: `
          <h2>New Website Enquiry</h2>
          <table style="border-collapse:collapse;">
            <tr><td style="padding:8px;font-weight:bold;">Name:</td><td style="padding:8px;">${name}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Phone:</td><td style="padding:8px;">${phone}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Email:</td><td style="padding:8px;">${email || 'N/A'}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Service:</td><td style="padding:8px;">${service || 'General'}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Message:</td><td style="padding:8px;">${message}</td></tr>
          </table>
        `,
      });
      console.log('Email notification sent.');
    }

    res.json({ success: true, message: 'Enquiry submitted successfully! We will contact you soon.' });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ success: false, message: 'Something went wrong. Please call us directly.' });
  }
});

// WhatsApp redirect helper
app.get('/api/whatsapp', (req, res) => {
  const message = req.query.message || 'Hi, I am interested in your PVC works services.';
  const phone = '919042700012';
  res.redirect(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
});

// Catch-all: serve index.html for SPA-like navigation
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🏠 Nandhu PVC Works server running at http://localhost:${PORT}\n`);
});
