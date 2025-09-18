import nodemailer from "nodemailer"
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
 service : 'gmail',
  auth: {
    user: process.env.mail,
    pass: process.env.mail_pass,
  },
});

const sender = async (user) => {
  const info = await transporter.sendMail({
    from: 'Vaishnavi',
    to: user.email,
    subject: "contact response",
    text: `Hi ${user.name},

Thank you for contacting us. We have successfully received your message and our team will get back to you within 24–48 hours.

Here is a copy of your message:
"${user.message}"

We appreciate your patience.

Warm regards,  
Vaishnavi`,
  });

  console.log("Message sent:", info.messageId);
};

export default sender;