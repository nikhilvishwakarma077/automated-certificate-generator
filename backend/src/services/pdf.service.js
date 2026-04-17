import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

export const generatePDF = async (html, filename) => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: "domcontentloaded" });

    const filePath = path.resolve(`certificates/${filename}.pdf`);

    await page.pdf({
        path: filePath,
        printBackground: true,
        landscape: true,
        preferCSSPageSize: true,
        margin: {
            top: "0px",
            bottom: "0px",
            left: "0px",
            right: "0px",
        },
    });

    await browser.close();

    return filePath;
};