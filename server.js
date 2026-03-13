const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();
const app = express();

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

function createMailer(port) {
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const secure = port === 465;

    return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        // Avoid hanging requests if SMTP is blocked by firewall/network.
        connectionTimeout: 7000,
        greetingTimeout: 7000,
        socketTimeout: 12000
    });
}

function smtpErrorToClientMessage(err) {
    const code = err && err.code ? String(err.code) : '';
    const responseCode = err && err.responseCode ? Number(err.responseCode) : 0;
    const message = err && err.message ? String(err.message) : '';

    if (code === 'EAUTH' || responseCode === 535) {
        return 'SMTP authentication failed. For Gmail, enable 2-Step Verification and use an App Password in SMTP_PASS.';
    }
    if (code === 'ECONNECTION' || code === 'ETIMEDOUT' || code === 'ESOCKET' || /timed out/i.test(message)) {
        return 'Unable to connect to Gmail SMTP. Check internet/firewall. If port 587 is blocked, try SMTP_PORT=465.';
    }
    return 'Failed to send email. Please try again later.';
}

async function sendMailWithTimeout(transporter, mailOptions) {
    const timeoutMs = 8000;
    const sendPromise = transporter.sendMail(mailOptions);
    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('SMTP send timed out')), timeoutMs);
    });

    try {
        return await Promise.race([sendPromise, timeoutPromise]);
    } finally {
        // If the timeout wins, sendPromise may still reject later; swallow it to avoid crashing the process.
        sendPromise.catch(() => {});
        transporter.close();
    }
}

function isSmtpConnectionIssue(err) {
    const code = err && err.code ? String(err.code) : '';
    const message = err && err.message ? String(err.message) : '';
    return (
        code === 'ECONNECTION' ||
        code === 'ETIMEDOUT' ||
        code === 'ESOCKET' ||
        /timed out/i.test(message)
    );
}

async function sendMailSmart(mailOptions) {
    const rawPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : null;
    const portsToTry = [];

    if (rawPort) {
        portsToTry.push(rawPort);
        // Many networks block 587; allow a fallback to 465 (and vice-versa).
        if (rawPort === 587) portsToTry.push(465);
        if (rawPort === 465) portsToTry.push(587);
    } else {
        portsToTry.push(465, 587);
    }

    let lastErr = null;
    for (const port of [...new Set(portsToTry)]) {
        const transporter = createMailer(port);
        try {
            await sendMailWithTimeout(transporter, mailOptions);
            return;
        } catch (err) {
            lastErr = err;
            if (!isSmtpConnectionIssue(err)) break;
        }
    }

    throw lastErr;
}

// Set up routes for each page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/academics.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'academics.html'));
});

app.get('/admissions.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'admissions.html'));
});

app.get('/gallery.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'gallery.html'));
});

app.get('/contact.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({ ok: false, error: 'Missing required fields.' });
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const mailTo = process.env.MAIL_TO;

    if (!smtpUser || !smtpPass || !mailTo || smtpPass === 'PASTE_GMAIL_APP_PASSWORD_HERE') {
        return res.status(500).json({
            ok: false,
            error: 'Email is not configured. Set SMTP_USER/SMTP_PASS/MAIL_TO in .env (use a Gmail App Password).'
        });
    }

    const mailSubject = `Contact: ${subject} (${name})`;
    const text = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || '-'}`,
        `Subject: ${subject}`,
        '',
        message
    ].join('\n');

    try {
        await sendMailSmart({
            from: process.env.MAIL_FROM || smtpUser,
            to: mailTo,
            replyTo: email,
            subject: mailSubject,
            text
        });
        return res.json({ ok: true });
    } catch (err) {
        console.error('Failed to send contact email:', err && err.message ? err.message : err);
        return res.status(500).json({ ok: false, error: smtpErrorToClientMessage(err) });
    }
});

app.post('/api/admissions', async (req, res) => {
    const {
        student_name,
        dob,
        gender,
        class: applying_class,
        parent_name,
        email,
        phone,
        address,
        message
    } = req.body;

    if (!student_name || !dob || !gender || !applying_class || !parent_name || !email || !phone || !address) {
        return res.status(400).json({ ok: false, error: 'Missing required fields.' });
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const mailTo = process.env.MAIL_TO;

    // Guard against missing/default placeholder config.
    if (!smtpUser || !smtpPass || !mailTo || smtpPass === 'PASTE_GMAIL_APP_PASSWORD_HERE') {
        return res.status(500).json({
            ok: false,
            error: 'Email is not configured. Set SMTP_USER/SMTP_PASS/MAIL_TO in .env (use a Gmail App Password).'
        });
    }

    const subject = `New Admission: ${student_name} (Class ${applying_class})`;
    const text = [
        `Student Name: ${student_name}`,
        `Date of Birth: ${dob}`,
        `Gender: ${gender}`,
        `Applying for Class: ${applying_class}`,
        `Parent/Guardian Name: ${parent_name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Address: ${address}`,
        `Additional Info: ${message || '-'}`
    ].join('\n');

    try {
        await sendMailSmart({
            from: process.env.MAIL_FROM || process.env.SMTP_USER,
            to: mailTo,
            replyTo: email,
            subject,
            text
        });
        return res.json({ ok: true });
    } catch (err) {
        console.error('Failed to send admissions email:', err && err.message ? err.message : err);
        return res.status(500).json({ ok: false, error: smtpErrorToClientMessage(err) });
    }
});

// 404 error handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

// Start server
const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => {
    console.log(`════════════════════════════════════════════════════════`);
    console.log(`✅ Modern Academy Server is Running!`);
    console.log(`════════════════════════════════════════════════════════`);
    console.log(`📍 Open your browser and go to:`);
    console.log(`   http://localhost:${PORT}`);
    console.log(`════════════════════════════════════════════════════════`);
    console.log(`Press Ctrl+C to stop the server`);
    console.log(`════════════════════════════════════════════════════════`);
});
