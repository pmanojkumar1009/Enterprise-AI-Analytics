import { pdf } from "@react-pdf/renderer";
import ExecutiveReport from "../pdf/ExecutiveReport";

export async function exportProfessionalPDF() {
  try {
    const blob = await pdf(<ExecutiveReport />).toBlob();

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Enterprise_Executive_Report.pdf";

    link.click();

    URL.revokeObjectURL(url);
  } catch (error) {
    console.error(error);
    alert("Failed to generate professional PDF.");
  }
}