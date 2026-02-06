const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
app.use(cors({
  origin: "https://portfolio-riyaz-theta.vercel.app/"
}));
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const nodemailer = require('nodemailer');

// Routes
app.get('/', (req, res) => {
    res.send('Portfolio API is running...');
});

app.post('/api/contact', async (req, res) => {
    const { name, email, message, budget, services } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Please fill in all fields' });
    }

    // Configure Transporter
    const transporter = nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const servicesList = services && services.length > 0 ? services.join(", ") : "None";

    // Email to Admin (You)
    const adminMailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New Portfolio Message from ${name}`,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                <h2 style="color: #7c3aed;">New Contact Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Budget:</strong> $${budget}</p>
                <p><strong>Services:</strong> ${servicesList}</p>
                <br>
                <p><strong>Message:</strong></p>
                <div style="background: #f4f4f5; padding: 15px; border-radius: 8px;">${message}</div>
            </div>
        `
    };

    // Email to Client (Auto-reply)
    const clientMailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'I received your message! 🚀',
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                <h2>Hi ${name},</h2>
                <p>Thanks for reaching out! I've received your inquiry regarding <strong>${servicesList}</strong>.</p>
                <p>I'll review your details and get back to you within 24 hours.</p>
                <br>
                <p>Best regards,</p>
                <p><strong>Riyaz</strong></p>
            </div>
        `
    };

    try {
        await transporter.sendMail(adminMailOptions);
        await transporter.sendMail(clientMailOptions);
        res.status(200).json({ success: true, message: 'Emails sent successfully' });
    } catch (error) {
        console.error("Email error:", error);
        res.status(500).json({ success: false, message: 'Failed to send email', error: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
