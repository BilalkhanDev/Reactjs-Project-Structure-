import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router";
import inspectionService from "../service/inspection.service";
import { DescriptionList, DescriptionTerm, DescriptionDetails } from "components/description-list";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Button } from "../../../theme/components/button";

const InspectionDetails = () => {
  const { id } = useParams();
  const [inspectionDetails, setInspectionDetails] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchInspectionDetails = async () => {
    const response = await inspectionService.getInspectionSubmissionById(id);
    console.log("Console",response)
    if (response) {
      setInspectionDetails(response);
    } else {
      console.error("Error fetching inspection details.");
    }
  };

  useEffect(() => {
    fetchInspectionDetails();
  }, [id]);

  const groupedItems = () => {
    const sections = inspectionDetails?.inspectionId?.sections || [];
    const items = inspectionDetails?.inspectionId?.items || [];
    const grouped = { ungrouped: items.filter((i) => !i.sectionId) };

    sections.forEach((section) => {
      grouped[section.sectionId] = items.filter((i) => i.sectionId === section.sectionId);
    });
    return grouped;
  };

  const renderValue = (item) => {
    switch (item.type) {
      case "checkbox":
        return (
          <div className="flex justify-center">
            <span
              style={{
                fontWeight: '600',
                padding: '8px',
                borderRadius: '8px',
                backgroundColor: item.value === "pass" ? '#dcfce7' : '#fee2e2',
                color: item.value === "pass" ? '#15803d' : '#dc2626'
              }}
            >
              {item.value === "pass" ? "Pass" : "Fail"}
            </span>
          </div>
        );
      case "photo":
        return (
          <div className="flex justify-center">
            <div className="cursor-pointer">
              <img 
                src={item.value} 
                alt={item.name} 
                style={{ width: '96px', height: '96px', objectFit: 'cover' }}
                crossOrigin="anonymous"
                onError={(e) => {
                  // Replace with placeholder on error
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik00OCA2NEw0MCA0OEw1NiA0OEw0OCA2NFoiIGZpbGw9IiM5Q0EzQUYiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzNiIgcj0iNCIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSI0OCIgeT0iODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5Q0EzQUYiIGZvbnQtc2l6ZT0iMTIiPkltYWdlPC90ZXh0Pgo8L3N2Zz4K';
                }}
              />
            </div>
          </div>
        );
      case "signature":
        return (
          <div className="flex justify-center" style={{ border: '2px dashed #d1d5db', padding: '16px', borderRadius: '8px' }}>
            <span style={{ color: '#6b7280' }}>{item.value ? "Signature added" : "Please sign here"}</span>
          </div>
        );
      default:
        return item.value;
    }
  };

  // Proxy image through your backend to avoid CORS
  const getProxiedImageUrl = (originalUrl) => {
    // If you have a backend proxy endpoint
    // return `/api/proxy-image?url=${encodeURIComponent(originalUrl)}`;
    return originalUrl; // Fallback to original
  };

  // Convert image to base64 using a proxy canvas
  const imageToBase64 = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = this.width;
        canvas.height = this.height;
        ctx.drawImage(this, 0, 0);
        
        try {
          const dataURL = canvas.toDataURL('image/png');
          resolve(dataURL);
        } catch (e) {
          reject(e);
        }
      };
      
      img.onerror = () => {
        // Return placeholder image on error
        resolve('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik00OCA2NEw0MCA0OEw1NiA0OEw0OCA2NFoiIGZpbGw9IiM5Q0EzQUYiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzNiIgcj0iNCIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSI0OCIgeT0iODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5Q0EzQUYiIGZvbnQtc2l6ZT0iMTIiPkltYWdlPC90ZXh0Pgo8L3N2Zz4K');
      };
      
      img.src = url;
    });
  };

  // Canvas-based PDF with proper CORS handling
  const captureAndDownloadPDF = async () => {
    setIsGenerating(true);
    
    try {
      const element = document.getElementById("inspection-report");
      if (!element) {
        console.error("Element not found");
        return;
      }

      // Clone element to avoid modifying original
      const clonedElement = element.cloneNode(true);
      clonedElement.style.position = 'absolute';
      clonedElement.style.left = '-9999px';
      clonedElement.style.top = '0';
      clonedElement.style.backgroundColor = 'white';
      document.body.appendChild(clonedElement);

      // Replace all images with base64 versions or placeholders
      const images = clonedElement.querySelectorAll('img');
      await Promise.all(
        Array.from(images).map(async (img) => {
          try {
            const base64 = await imageToBase64(img.src);
            img.src = base64;
          } catch (e) {
            console.warn('Failed to convert image:', img.src);
            img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik00OCA2NEw0MCA0OEw1NiA0OEw0OCA2NFoiIGZpbGw9IiM5Q0EzQUYiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzNiIgcj0iNCIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSI0OCIgeT0iODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5Q0EzQUYiIGZvbnQtc2l6ZT0iMTIiPkltYWdlPC90ZXh0Pgo8L3N2Zz4K';
          }
        })
      );

      // Add inline styles to override CSS
      const style = document.createElement('style');
      style.textContent = `
        * {
          color: rgb(0, 0, 0) !important;
          background-color: rgb(255, 255, 255) !important;
          border-color: rgb(209, 213, 219) !important;
        }
        [style*="background-color: rgb(220, 252, 231)"] {
          background-color: rgb(220, 252, 231) !important;
        }
        [style*="color: rgb(21, 128, 61)"] {
          color: rgb(21, 128, 61) !important;
        }
        [style*="background-color: rgb(254, 226, 226)"] {
          background-color: rgb(254, 226, 226) !important;
        }
        [style*="color: rgb(220, 38, 38)"] {
          color: rgb(220, 38, 38) !important;
        }
      `;
      clonedElement.appendChild(style);

      // Wait a bit for images to load
      await new Promise(resolve => setTimeout(resolve, 1000));

      const canvas = await html2canvas(clonedElement, {
        scale: 2,
        useCORS: false,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: clonedElement.scrollWidth,
        height: clonedElement.scrollHeight
      });

      // Remove cloned element
      document.body.removeChild(clonedElement);

      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      const doc = new jsPDF('p', 'mm', 'a4');
      let position = 0;

      doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        doc.addPage();
        doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const fileName = `${inspectionDetails?.inspectionId?.name || "Inspection Report"}.pdf`;
      doc.save(fileName);
      
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. The images might not be accessible due to CORS restrictions.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Simple print method (best fallback)
  const printReport = () => {
    const printContent = document.getElementById("inspection-report").innerHTML;
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
      <html>
        <head>
          <title>${inspectionDetails?.inspectionId?.name || "Inspection Report"}</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 20px;
              color: black;
              background: white;
            }
            .container { max-width: 800px; margin: 0 auto; }
            .text-xl { font-size: 1.25rem; font-weight: 600; }
            .text-lg { font-size: 1.125rem; }
            .text-sm { font-size: 0.875rem; }
            .font-semibold { font-weight: 600; }
            .font-medium { font-weight: 500; }
            .mb-6 { margin-bottom: 1.5rem; }
            .mb-4 { margin-bottom: 1rem; }
            .mb-8 { margin-bottom: 2rem; }
            .p-6 { padding: 1.5rem; }
            .p-4 { padding: 1rem; }
            .p-2 { padding: 0.5rem; }
            .text-center { text-align: center; }
            .text-left { text-align: left; }
            .grid { display: grid; }
            .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .gap-6 { gap: 1.5rem; }
            .bg-white { background-color: white; }
            .rounded-md { border-radius: 0.375rem; }
            .shadow-sm { box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); }
            .text-gray-600 { color: #6b7280; }
            .text-gray-700 { color: #374151; }
            .flex { display: flex; }
            .justify-center { justify-content: center; }
            img { max-width: 96px; max-height: 96px; object-fit: cover; }
            @media print {
              body { margin: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            ${printContent}
          </div>
        </body>
      </html>
    `);
    
    printWindow.document.close();
    
    // Wait for images to load before printing
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 1000);
  };

  if (!inspectionDetails) return <div>Loading...</div>;

  return (
    <div className="container mx-auto px-6 py-8">
      <div id="inspection-report" className="bg-white">
        <h1 className="text-xl font-semibold mb-6 text-center">{inspectionDetails?.inspectionId?.name}</h1>
        <p className="mb-6 text-center text-lg text-gray-600">{inspectionDetails?.inspectionId?.description}</p>

        {groupedItems().ungrouped.length > 0 && (
          <div className="mb-8">
            <div className="bg-white rounded-md shadow-sm p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {groupedItems().ungrouped.map((item) => (
                  <div key={item.itemId} className="p-2">
                    <DescriptionList>
                      <DescriptionTerm className="text-sm font-medium text-left">{item.name}</DescriptionTerm>
                      <DescriptionDetails className="text-sm font-semibold text-gray-700 text-center">
                        {renderValue(item)}
                      </DescriptionDetails>
                    </DescriptionList>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {inspectionDetails?.inspectionId?.sections?.map((section) => (
          <div key={section.sectionId} className="mb-8">
            <div className="bg-white rounded-md shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 text-center">{section.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {groupedItems()[section.sectionId]?.map((item) => (
                  <div key={item.itemId} className="p-4">
                    <DescriptionList>
                      <DescriptionTerm className="text-sm font-medium text-left">{item.name}</DescriptionTerm>
                      <DescriptionDetails className="text-sm font-semibold text-gray-700 text-center">
                        {renderValue(item)}
                      </DescriptionDetails>
                    </DescriptionList>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8 flex gap-4 justify-center flex-wrap">
        <Button
          onClick={printReport}
          className="py-2 px-4 rounded-lg shadow-md bg-blue-500 hover:bg-blue-600 text-white"
        >
          Print Report (Recommended)
        </Button>
        
        <Button
          onClick={captureAndDownloadPDF}
          disabled={isGenerating}
          className={`py-2 px-4 rounded-lg shadow-md ${
            isGenerating 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {isGenerating ? 'Generating PDF...' : 'Download PDF (May have image issues)'}
        </Button>
      </div>
      
      {/* Note about image issues */}
      <div className="text-center mt-4 text-sm text-gray-600">
        <p>Note: If images don't appear in PDF, use the "Print Report" button and select "Save as PDF" from your browser.</p>
      </div>
    </div>
  );
};

export default InspectionDetails;