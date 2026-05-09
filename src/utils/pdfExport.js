import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportDashboardToPDF = async (elementId, filename = 'Individual_Progress_Report.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error("Element not found for PDF export");
    return;
  }

  try {
    // Add a temporary class to optimize for PDF rendering if needed
    element.classList.add('pdf-export-mode');

    // Capture the DOM element
    const canvas = await html2canvas(element, {
      scale: 2, // Higher resolution
      useCORS: true,
      logging: false,
      backgroundColor: '#050510', // Dark background to match app theme
    });

    // Remove the temporary class
    element.classList.remove('pdf-export-mode');

    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    
    // Calculate PDF dimensions (A4 size)
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    // Scale image to fit PDF width
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    
    const finalWidth = imgWidth * ratio;
    const finalHeight = imgHeight * ratio;
    
    // Center the image
    const x = (pdfWidth - finalWidth) / 2;
    const y = 10; // 10mm margin top

    pdf.addImage(imgData, 'JPEG', x, y, finalWidth, finalHeight);
    
    // Add official header/footer text
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text("SUMOBOT TACTICAL SYSTEMS - CLASSIFIED", pdfWidth / 2, pdfHeight - 10, { align: 'center' });
    
    pdf.save(filename);
    return true;
  } catch (error) {
    console.error("PDF Export failed:", error);
    return false;
  }
};
