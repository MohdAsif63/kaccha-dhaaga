const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    const transporter = nodemailer.createTransport({
        host: process.env.BREVO_HOST || 'smtp-relay.brevo.com',
        port: process.env.BREVO_PORT || 587,
        auth: {
            user: process.env.BREVO_USER,
            pass: process.env.BREVO_PASS
        }
    });

    const mailOptions = {
        from: `"Kaccha Dhaaga" <${process.env.BREVO_USER}>`,
        to: options.email,
        subject: options.subject,
        html: options.message
    };

    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;