const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || 'meltedcakes-secret';
const ADMIN_FILE = path.join(__dirname, 'admin.json');

app.use(cors());
app.use(bodyParser.json());

// Ensure admin file exists
if (!fs.existsSync(ADMIN_FILE)) {
  fs.writeFileSync(ADMIN_FILE, JSON.stringify({ password: process.env.ADMIN_PASSWORD || 'admin123' }, null, 2));
}

function readAdmin() {
  try {
    return JSON.parse(fs.readFileSync(ADMIN_FILE));
  } catch (e) {
    return { password: process.env.ADMIN_PASSWORD || 'admin123' };
  }
}

function writeAdmin(obj) {
  fs.writeFileSync(ADMIN_FILE, JSON.stringify(obj, null, 2));
}

// Login endpoint
app.post('/admin/login', (req, res) => {
  const { password } = req.body || {};
  const admin = readAdmin();
  if (password && password === admin.password) {
    const token = jwt.sign({ role: 'admin' }, SECRET, { expiresIn: '8h' });
    return res.json({ token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

// Change password (requires valid token)
app.post('/admin/change-password', (req, res) => {
  const auth = req.headers['authorization'] || '';
  const token = auth.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    jwt.verify(token, SECRET);
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
  const { newPassword } = req.body || {};
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ error: 'New password required (min 6 chars)' });
  }
  const admin = readAdmin();
  admin.password = newPassword;
  writeAdmin(admin);
  return res.json({ ok: true });
});

// Notify endpoint - receives webhook events from frontend
app.post('/notify', async (req, res) => {
  const body = req.body || {};
  console.log('[notify] received:', body);

  // Try to email if SMTP env vars configured
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const notifyTo = process.env.NOTIFY_EMAIL;

  if (smtpHost && smtpUser && smtpPass && notifyTo) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
        secure: false,
        auth: { user: smtpUser, pass: smtpPass }
      });

      const subject = `MeltedCakes Notification: ${body.type || 'event'}`;
      const text = JSON.stringify(body.payload || body, null, 2);

      await transporter.sendMail({
        from: smtpUser,
        to: notifyTo,
        subject,
        text
      });

      console.log('Email sent to', notifyTo);
    } catch (e) {
      console.warn('Failed to send email', e);
    }
  }

  return res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`MeltedCakes server running on http://127.0.0.1:${PORT}`);
});
