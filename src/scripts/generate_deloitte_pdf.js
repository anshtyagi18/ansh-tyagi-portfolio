const { PDFDocument, rgb, StandardFonts } = require("pdf-lib");
const fs = require("fs");
const path = require("path");

async function createDeloittePDF() {
  const pdfDoc = await PDFDocument.create();
  const width = 841.89;
  const height = 595.28;
  const page = pdfDoc.addPage([width, height]);

  const fontHelveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontHelvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: rgb(1, 1, 1),
  });

  page.drawText("Deloitte", {
    x: 60,
    y: height - 90,
    size: 38,
    font: fontHelveticaBold,
    color: rgb(0, 0, 0),
  });

  const deloitteWidth = fontHelveticaBold.widthOfTextAtSize("Deloitte", 38);
  page.drawCircle({
    x: 60 + deloitteWidth + 6,
    y: height - 90 + 8,
    size: 4.5,
    color: rgb(134 / 255, 188 / 255, 37 / 255),
  });

  page.drawLine({
    start: { x: 60, y: height - 110 },
    end: { x: width - 60, y: height - 110 },
    thickness: 0.5,
    color: rgb(0.85, 0.85, 0.85),
  });

  page.drawText("Ansh Tyagi", {
    x: 60,
    y: height - 170,
    size: 42,
    font: fontHelveticaBold,
    color: rgb(0.12, 0.12, 0.12),
  });

  page.drawText("Data Analytics Job Simulation", {
    x: 60,
    y: height - 225,
    size: 30,
    font: fontHelveticaBold,
    color: rgb(0.15, 0.15, 0.15),
  });

  page.drawText("Certificate of Completion", {
    x: 60,
    y: height - 275,
    size: 22,
    font: fontHelvetica,
    color: rgb(0.3, 0.3, 0.3),
  });

  page.drawText("August 18th, 2026", {
    x: 60,
    y: height - 305,
    size: 16,
    font: fontHelvetica,
    color: rgb(0.35, 0.35, 0.35),
  });

  page.drawText(
    "Over the period of August 2026, Ansh Tyagi has completed practical tasks in:",
    {
      x: 60,
      y: height - 380,
      size: 11,
      font: fontHelvetica,
      color: rgb(0.2, 0.2, 0.2),
    },
  );

  page.drawText("Data analysis", {
    x: 60,
    y: height - 402,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.2),
  });

  page.drawText("Forensic technology", {
    x: 60,
    y: height - 418,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.2),
  });

  page.drawText("Tina McCreery", {
    x: width - 260,
    y: height - 420,
    size: 13,
    font: fontHelveticaBold,
    color: rgb(0.1, 0.1, 0.1),
  });

  page.drawText("Chief Human", {
    x: width - 260,
    y: height - 438,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.3, 0.3, 0.3),
  });

  page.drawText("Resources Officer,", {
    x: width - 260,
    y: height - 453,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.3, 0.3, 0.3),
  });

  page.drawText("Deloitte", {
    x: width - 260,
    y: height - 468,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.3, 0.3, 0.3),
  });

  page.drawLine({
    start: { x: 60, y: 70 },
    end: { x: width - 60, y: 70 },
    thickness: 0.5,
    color: rgb(0.85, 0.85, 0.85),
  });

  const footerText =
    "Enrolment Verification Code 6a843736e0a44a9b249d6116  |  User Verification Code 3nLY2xF8ziYe6CAp5  |  Issued by Forage";
  page.drawText(footerText, {
    x: 60,
    y: 50,
    size: 9,
    font: fontHelvetica,
    color: rgb(0.55, 0.55, 0.55),
  });

  const outDir = path.join(process.cwd(), "public/certificates");
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(
    path.join(outDir, "Deloitte_Data_Analytics_Simulation_Certificate.pdf"),
    pdfBytes,
  );
  console.log("PDF successfully generated in public/certificates!");
}

createDeloittePDF().catch((err) => {
  console.error(err);
  process.exit(1);
});
