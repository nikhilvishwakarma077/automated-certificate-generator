import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";
dotenv.config();
import fs from "fs";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendEmailWithAttachment = async (to, filePath) => {
  const fileContent = fs.readFileSync(filePath).toString("base64");

  const msg = {
    to,
    from: process.env.EMAIL_FROM,
    subject: "Your Certificate 🎉",
    html: `
    <p>Dear Participant,</p>

    <p>
      Thank you for taking part in the <strong>Poster Making Competition</strong> organized by <strong>Savishkar</strong>.
    </p>

    <p>
      We appreciate your effort, creativity, and participation in making the event a success. 
      Your certificate of participation is attached to this email.
    </p>

    <p>
      Please review the certificate carefully. If you notice any errors (such as name spelling), 
      feel free to reach out so it can be corrected.
    </p>

    <p>
      We look forward to your participation in future events.
    </p>

    <br/>

    <p>
      Best regards,<br/>
      <strong>Team Savishkar</strong>
    </p>
  `,
    attachments: [
      {
        content: fileContent,
        filename: "certificate.pdf",
        type: "application/pdf",
        disposition: "attachment",
      },
    ],
  };

  try {
    const response = await sgMail.send(msg);
  } catch (error) {
    console.error("SendGrid error:", error.response?.body || error.message);
    throw error;
  }
};