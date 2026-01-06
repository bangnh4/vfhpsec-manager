import { jsPDF } from "jspdf";

export const generateCardPDF = (employeeData) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // Cấu hình kích thước thẻ tiêu chuẩn ID-1
  const cardWidth = 85.6;
  const cardHeight = 54;
  const marginX = 15;
  const marginY = 20;
  const gap = 5;

  employeeData.forEach((emp, index) => {
    if (index > 0 && index % 8 === 0) doc.addPage();
    
    const col = index % 2;
    const row = Math.floor((index % 8) / 2);
    
    const x = marginX + col * (cardWidth + gap);
    const y = marginY + row * (cardHeight + gap);

    // Vẽ khung thẻ
    doc.setDrawColor(217, 38, 28); // Màu đỏ VFHPSEC
    doc.roundedRect(x, y, cardWidth, cardHeight, 3, 3);
    
    // Thêm nội dung (Tên, ID, v.v.)
    doc.setFontSize(10);
    doc.text(emp.name, x + 5, y + 15);
    doc.setFontSize(8);
    doc.text(`ID: ${emp.id}`, x + 5, y + 25);
  });

  doc.save("VFHPSEC_Cards_Print.pdf");
};