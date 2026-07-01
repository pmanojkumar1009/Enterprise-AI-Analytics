import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export async function exportDashboardPDF() {
  try {
    const report = document.getElementById("report-content");

    if (!report) {
      alert("Report not found");
      return;
    }

    // Render the report element at 3.5x resolution for ultra-high print quality and clarity
    const dataUrl = await toPng(report, {
      cacheBust: true,
      pixelRatio: 3.5,
    });

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    
    // Calculate height of the image on the PDF page based on aspect ratio
    const imgHeight = (report.scrollHeight * imgWidth) / report.scrollWidth;
    let heightLeft = imgHeight;
    let position = 0;

    // Page 1
    pdf.addImage(dataUrl, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Subsequent pages
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(dataUrl, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("Enterprise_Executive_Report.pdf");
  } catch (err) {
    console.error(err);
    alert("Unable to export PDF.");
  }
}