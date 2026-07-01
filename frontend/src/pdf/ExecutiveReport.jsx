import { Document } from "@react-pdf/renderer";
import CoverPage from "./CoverPage";

export default function ExecutiveReport() {
  return (
    <Document>
      <CoverPage />
    </Document>
  );
}