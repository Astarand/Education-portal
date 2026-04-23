const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

exports.generateCertificate = (
  studentName,
  courseName,
  logoPath,//= "uploads/img/logo.png" // dynamic logo
  signature  
) => {
  const fileName = `certificate_${Date.now()}.pdf`;
  const filePath = path.join("uploads", fileName);


  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
    margin: 50,
  });

    // Signature Image Position
  const signX = doc.page.width - 250;
  const signY = doc.page.height - 150;
  doc.pipe(fs.createWriteStream(filePath));

  // Border
  doc
    .lineWidth(4)
    .rect(20, 20, doc.page.width - 40, doc.page.height - 40)
    .stroke();

  // Inner Border
  doc
    .lineWidth(1)
    .rect(30, 30, doc.page.width - 60, doc.page.height - 60)
    .stroke();

  // LOGO (Dynamic)
  if (fs.existsSync(logoPath)) {
    doc.image(logoPath, 60, 50, { width: 100 });
  }

  // Title
  doc
    .fontSize(30)
    .font("Helvetica-Bold")
    .text("CERTIFICATE OF COMPLETION", 0, 80, {
      align: "center",
    });

  doc.moveDown(2);

  // Subtitle
  doc
    .fontSize(16)
    .font("Helvetica")
    .text("This is to certify that", {
      align: "center",
    });

  doc.moveDown(1);

  // Student Name
  doc
    .fontSize(28)
    .font("Helvetica-Bold")
    .fillColor("#2c3e50")
    .text(studentName, {
      align: "center",
    });

  doc.moveDown(1);

  // Course Text
  doc
    .fontSize(16)
    .font("Helvetica")
    .fillColor("black")
    .text("has successfully completed the course", {
      align: "center",
    });

  doc.moveDown(1);

  // Course Name
  doc
    .fontSize(22)
    .font("Helvetica-Bold")
    .fillColor("#27ae60")
    .text(courseName, {
      align: "center",
    });

  doc.moveDown(2);

  // Date
  const date = new Date().toLocaleDateString();

  doc
    .fontSize(14)
    .fillColor("black")
    .text(`Date: ${date}`, 100, doc.page.height - 100);

  // ✍️ Signature Line
	if (signature && fs.existsSync(signature)) {
	  doc.image(signature, signX, signY, { width: 120 });
	} else {
	  doc
		.moveTo(signX, signY + 40)
		.lineTo(signX + 150, signY + 40)
		.stroke();
	}

// Signature Label
doc
  .fontSize(12)
  .fillColor("black")
  .text("Authorized Signature", signX, signY + 50);

  //Footer
  doc
    .fontSize(10)
    .fillColor("gray")
    .text(
      "This certificate is system generated.",
      0,
      doc.page.height - 40,
      { align: "center" }
    );

  doc.end();

  return filePath;
};