const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'mohdasif639444@gmail.com', 
            pass: 'xwcc wfna yaom yvwt'         
        }
    });

    const mailOptions = {
        from: '"Kaccha Dhaaga" <mohdasif639444@gmail.com>',
        to: options.email,
        subject: options.subject,
        html: options.message
    };

    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;