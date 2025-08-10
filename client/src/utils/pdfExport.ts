import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { type Analysis } from '@shared/schema';

export async function exportAnalysisToPDF(analysis: Analysis) {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // Helper function to add text with word wrapping
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12) => {
    pdf.setFontSize(fontSize);
    const lines = pdf.splitTextToSize(text, maxWidth);
    pdf.text(lines, x, y);
    return y + (lines.length * fontSize * 0.35); // Return new y position
  };

  // Title
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Resume Analysis Report', margin, yPosition);
  yPosition += 15;

  // Basic Info
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`File: ${analysis.fileName}`, margin, yPosition);
  yPosition += 8;
  pdf.text(`Analysis Date: ${new Date(analysis.createdAt).toLocaleDateString()}`, margin, yPosition);
  yPosition += 15;

  // Overall Score Section
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Overall Score', margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Overall Match: ${analysis.overallScore}%`, margin, yPosition);
  yPosition += 8;
  pdf.text(`Skills Match: ${analysis.skillsScore}%`, margin, yPosition);
  yPosition += 8;
  pdf.text(`Experience Match: ${analysis.experienceScore}%`, margin, yPosition);
  yPosition += 8;
  pdf.text(`Education Match: ${analysis.educationScore}%`, margin, yPosition);
  yPosition += 8;
  pdf.text(`Keywords Match: ${analysis.keywordsScore}%`, margin, yPosition);
  yPosition += 15;

  // Summary Section
  if (yPosition > pageHeight - 50) {
    pdf.addPage();
    yPosition = margin;
  }

  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('AI Summary', margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  yPosition = addWrappedText(analysis.summary, margin, yPosition, pageWidth - 2 * margin);
  yPosition += 15;

  // Gap Analysis
  const gapAnalysis = analysis.gapAnalysis as Array<{type: string; title: string; description: string}>;
  if (gapAnalysis.length > 0) {
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = margin;
    }

    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Gap Analysis', margin, yPosition);
    yPosition += 10;

    gapAnalysis.forEach((gap, index) => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = margin;
      }

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${index + 1}. ${gap.title}`, margin, yPosition);
      yPosition += 6;

      pdf.setFont('helvetica', 'normal');
      yPosition = addWrappedText(gap.description, margin + 5, yPosition, pageWidth - 2 * margin - 5, 10);
      yPosition += 8;
    });
    yPosition += 10;
  }

  // Employment History
  const employmentHistory = analysis.employmentHistory as Array<{
    title: string; 
    company: string; 
    skills: string[]; 
    startDate: string; 
    endDate: string;
  }>;
  
  if (employmentHistory.length > 0) {
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = margin;
    }

    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Employment History', margin, yPosition);
    yPosition += 10;

    employmentHistory.forEach((job, index) => {
      if (yPosition > pageHeight - 40) {
        pdf.addPage();
        yPosition = margin;
      }

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${job.title} at ${job.company}`, margin, yPosition);
      yPosition += 6;

      pdf.setFont('helvetica', 'normal');
      pdf.text(`${job.startDate} - ${job.endDate}`, margin, yPosition);
      yPosition += 6;

      if (job.skills.length > 0) {
        pdf.text(`Skills: ${job.skills.join(', ')}`, margin, yPosition);
        yPosition += 6;
      }
      yPosition += 8;
    });
    yPosition += 10;
  }

  // Recommendations
  const recommendations = analysis.recommendations as Array<{type: string; title: string; description: string}>;
  if (recommendations.length > 0) {
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = margin;
    }

    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Recommendations', margin, yPosition);
    yPosition += 10;

    recommendations.forEach((rec, index) => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = margin;
      }

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${index + 1}. ${rec.title}`, margin, yPosition);
      yPosition += 6;

      pdf.setFont('helvetica', 'normal');
      yPosition = addWrappedText(rec.description, margin + 5, yPosition, pageWidth - 2 * margin - 5, 10);
      yPosition += 8;
    });
  }

  // Save the PDF
  const fileName = `resume-analysis-${analysis.fileName.replace('.pdf', '')}-${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(fileName);
}