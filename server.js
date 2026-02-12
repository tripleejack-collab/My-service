const express = require('express');
const multer = require('multer');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

app.use(express.static(path.join(__dirname)));
app.use(express.json());

const gmailUser = process.env.GMAIL_USER;
const gmailPass = process.env.GMAIL_PASS; // app password
const recipient = 'oikechukwu312@gmail.com';

if (!gmailUser || !gmailPass) {
  console.warn('GMAIL_USER or GMAIL_PASS not set. Email sending will fail until configured.');
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: gmailUser, pass: gmailPass },
});

app.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing required fields' });

  if (!gmailUser || !gmailPass) {
    return res.status(500).json({ error: 'Email not configured. Set GMAIL_USER and GMAIL_PASS.' });
  }

  const mailOptions = {
    from: gmailUser,
    to: recipient,
    subject: `Website message: ${subject || '(no subject)'}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ ok: true });
  } catch (err) {
    console.error('Mail send error:', err);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Keep previous /upload endpoint available if needed
app.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const fileBuffer = req.file.buffer;
  const fileContent = fileBuffer.toString('utf8');
  try {
    const mailOptions = {
      from: gmailUser,
      to: recipient,
      subject: 'Website file upload',
      text: `Uploaded file: ${req.file.originalname}\n\nContent:\n${fileContent}`,
      attachments: [{ filename: req.file.originalname, content: fileBuffer }],
    };
    await transporter.sendMail(mailOptions);
    res.json({ ok: true });
  } catch (err) {
    console.error('Mail send error:', err);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
