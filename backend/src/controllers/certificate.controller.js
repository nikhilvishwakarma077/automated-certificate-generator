import fs from "fs";
import path from "path";
import { replaceData } from "../utils/replaceData.js";
import { generatePDF } from "../services/pdf.service.js";
import { sendEmailWithAttachment } from "../services/email.service.js";

export const generateCertificate = async (req, res) => {
  try {
    const { name, email, course, date } = req.body;

    if (!name || !email || !course || !date) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const templatePath = path.resolve("src/templates/certificate.html");
    let html = fs.readFileSync(templatePath, "utf-8");

    const cssPath = path.resolve("src/templates/output.css");
    const css = fs.readFileSync(cssPath, "utf-8");

    html = `
      <style>${css}</style>
      ${html}
    `;


    const imagePath = path.join(process.cwd(), "images", "savishkar.png");
    const imageBase64 = fs.readFileSync(imagePath, "base64");
    const imageSrc = `data:image/png;base64,${imageBase64}`;

    html = replaceData(html, { name, course, date, logo: imageSrc });

    const filename = `${name}-${Date.now()}`;
    const filePath = await generatePDF(html, filename);

    await sendEmailWithAttachment(email, filePath);

    return res.status(200).json({
      success: true,
      message: "Certificate generated & email sent",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};