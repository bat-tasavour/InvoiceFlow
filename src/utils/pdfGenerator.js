
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (invoiceData, templateNumber) => {
  return new Promise(async (resolve, reject) => {
    let container = null;
    let styleElement = null;
    let root = null;

    try {
      console.log('Starting PDF generation with data:', invoiceData);
      
      // Create container with exact A4 dimensions
      container = document.createElement('div');
      container.style.cssText = `
        position: fixed;
        top: -20000px;
        left: -20000px;
        width: 794px;
        min-height: 1123px;
        background: white !important;
        font-family: Arial, sans-serif;
        font-size: 11px;
        line-height: 1.2;
        color: black !important;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        z-index: 9999;
        overflow: visible;
        opacity: 1;
        visibility: visible;
      `;
      document.body.appendChild(container);
      
      // Enhanced CSS injection
      styleElement = document.createElement('style');
      styleElement.textContent = `
        .pdf-container {
          width: 794px !important;
          min-height: 1123px !important;
          background: white !important;
          color: black !important;
          font-family: Arial, sans-serif !important;
          font-size: 11px !important;
          line-height: 1.2 !important;
          margin: 0 !important;
          padding: 0 !important;
          box-sizing: border-box !important;
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        .pdf-container * {
          font-family: Arial, sans-serif !important;
          color: black !important;
          background-color: transparent !important;
          box-sizing: border-box !important;
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        .pdf-container .page-container {
          width: 794px !important;
          min-height: 1123px !important;
          background: white !important;
          padding: 30px !important;
          margin: 0 !important;
          box-sizing: border-box !important;
          display: flex !important;
          flex-direction: column !important;
          page-break-after: always !important;
          position: relative !important;
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        .pdf-container .page-container:last-child {
          page-break-after: avoid !important;
        }
        
        .pdf-container .page-content {
          flex: 1 !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
          background: white !important;
          color: black !important;
        }
        
        .pdf-container table {
          width: 100% !important;
          border-collapse: collapse !important;
          font-size: 11px !important;
          background: white !important;
        }
        
        .pdf-container td, .pdf-container th {
          padding: 4px !important;
          font-size: 11px !important;
          color: black !important;
          vertical-align: top !important;
          background: white !important;
        }
        
        .pdf-container .border {
          border: 1px solid black !important;
        }
        
        .pdf-container .border-r {
          border-right: 1px solid black !important;
        }
        
        .pdf-container .border-t {
          border-top: 1px solid black !important;
        }
        
        .pdf-container .border-b {
          border-bottom: 1px solid black !important;
        }
        
        .pdf-container .border-l {
          border-left: 1px solid black !important;
        }
        
        .pdf-container .border-gray-400 {
          border-color: #9ca3af !important;
        }
        
        .pdf-container .font-bold {
          font-weight: bold !important;
        }
        
        .pdf-container .font-semibold {
          font-weight: 600 !important;
        }
        
        .pdf-container .text-center {
          text-align: center !important;
        }
        
        .pdf-container .text-right {
          text-align: right !important;
        }
        
        .pdf-container .text-left {
          text-align: left !important;
        }
        
        .pdf-container .bg-white {
          background-color: white !important;
        }
        
        .pdf-container img {
          max-width: 100% !important;
          max-height: 100% !important;
          object-fit: contain !important;
        }
      `;
      document.head.appendChild(styleElement);
      
      // Dynamic import and render
      const React = (await import('react')).default;
      const { createRoot } = (await import('react-dom/client')).default;
      const InvoiceTemplate = (await import('../components/InvoiceTemplate')).default;
      
      // Create component with proper styling
      const pdfInvoice = React.createElement('div', {
        className: 'pdf-container',
        style: {
          width: '794px',
          minHeight: '1123px',
          background: 'white',
          color: 'black',
          fontFamily: 'Arial, sans-serif',
          fontSize: '11px',
          lineHeight: '1.2',
          opacity: 1,
          visibility: 'visible'
        }
      }, React.createElement(InvoiceTemplate, {
        data: invoiceData,
        templateNumber: templateNumber
      }));
      
      // Render component
      root = createRoot(container);
      root.render(pdfInvoice);
      
      // Wait for rendering
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Wait for images
      const images = container.querySelectorAll('img');
      if (images.length > 0) {
        await Promise.all(Array.from(images).map(img => {
          return new Promise((resolve) => {
            if (img.complete) {
              resolve();
            } else {
              img.onload = resolve;
              img.onerror = resolve;
              setTimeout(resolve, 3000);
            }
          });
        }));
      }
      
      // Additional wait for CSS
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Container dimensions:', container.offsetWidth, container.offsetHeight);
      
      // Find page containers
      const pageContainers = container.querySelectorAll('.page-container');
      console.log('Found page containers:', pageContainers.length);
      
      // If no page containers found, look for template content directly
      let contentToCapture = pageContainers;
      if (pageContainers.length === 0) {
        const templateContent = container.querySelector('.bg-white, [class*="template"]');
        if (templateContent) {
          console.log('Using template content directly');
          contentToCapture = [templateContent];
        } else {
          console.log('Using entire container');
          contentToCapture = [container];
        }
      }
      
      if (contentToCapture.length === 0) {
        throw new Error('No content found to generate PDF');
      }
      
      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      // Process each page
      for (let i = 0; i < contentToCapture.length; i++) {
        const pageElement = contentToCapture[i];
        
        // Hide other pages if multiple exist
        if (contentToCapture.length > 1) {
          contentToCapture.forEach((page, index) => {
            page.style.display = index === i ? 'flex' : 'none';
          });
          await new Promise(resolve => setTimeout(resolve, 300));
        }
        
        console.log(`Processing page ${i + 1}/${contentToCapture.length}`);
        
        // Ensure proper styling
        pageElement.style.background = 'white';
        pageElement.style.color = 'black';
        pageElement.style.opacity = '1';
        pageElement.style.visibility = 'visible';
        
        // Capture with high quality
        const canvas = await html2canvas(pageElement, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          width: 794,
          height: 1123,
          windowWidth: 794,
          windowHeight: 1123,
          scrollX: 0,
          scrollY: 0,
          foreignObjectRendering: false,
          imageTimeout: 5000,
          removeContainer: false,
          logging: false,
          onclone: (clonedDoc) => {
            const clonedElements = clonedDoc.querySelectorAll('*');
            clonedElements.forEach(el => {
              el.style.background = 'white';
              el.style.color = 'black';
              el.style.opacity = '1';
              el.style.visibility = 'visible';
            });
          }
        });
        
        if (i > 0) {
          pdf.addPage();
        }
        
        // Add to PDF
        const imgData = canvas.toDataURL('image/png', 1.0);
        pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
        
        console.log(`Page ${i + 1} added to PDF`);
      }
      
      // Generate filename
      const { number, date } = invoiceData.invoice || {};
      const { name: companyName } = invoiceData.yourCompany || {};
      const { name: billToName } = invoiceData.billTo || {};
      const timestamp = new Date().getTime();

      let fileName;
      switch (templateNumber) {
        case 1:
          fileName = `${number || 'invoice'}.pdf`;
          break;
        case 2:
          fileName = `${companyName || 'company'}_${number || 'invoice'}.pdf`;
          break;
        default:
          fileName = `invoice_${number || timestamp}.pdf`;
      }

      console.log('Saving PDF as:', fileName);
      pdf.save(fileName);
      
      console.log('PDF generation completed successfully');
      resolve();
      
    } catch (error) {
      console.error('PDF generation failed:', error);
      reject(error);
    } finally {
      // Cleanup
      try {
        if (root) root.unmount();
        if (styleElement && document.head.contains(styleElement)) {
          document.head.removeChild(styleElement);
        }
        if (container && document.body.contains(container)) {
          document.body.removeChild(container);
        }
      } catch (cleanupError) {
        console.warn('Cleanup error:', cleanupError);
      }
    }
  });
};
