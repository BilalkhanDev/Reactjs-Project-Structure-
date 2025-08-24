import React, { useEffect, useState, useRef } from "react"; 
import { useParams } from "react-router"; 
import { CheckCircleIcon, XCircleIcon, DocumentArrowDownIcon, PrinterIcon } from "@heroicons/react/20/solid";
import inspectionService from "../service/inspection.service"; 
import { Button } from "../../../theme/components/button"; 
import { customToast } from "../../../theme/components/custom-toast"; 
import { SkeletonList } from "../../../theme/components/skeltons/listSkelton";

const InspectionDetails = () => {
  const { id } = useParams();
  const [inspectionDetails, setInspectionDetails] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loading, setLoading] = useState(false);
  const reportRef = useRef(null);

  const fetchInspectionDetails = async () => {
    setLoading(true);
    try {
      const response = await inspectionService.getInspectionSubmissionById(id);
      if (response) {
        setInspectionDetails(response);
      }
    } catch (error) {
      customToast.error(error?.response?.data?.message || "Internal Server Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInspectionDetails();
  }, [id]);

  const groupedItems = () => {
    const sections = inspectionDetails?.sections || [];
    const items = inspectionDetails?.items || [];
    const grouped = { ungrouped: items.filter((i) => !i.sectionId) };

    sections.forEach((section) => {
      grouped[section.sectionId] = items.filter((i) => i.sectionId === section.sectionId);
    });
    return grouped;
  };

  const renderValue = (item) => {
    switch (item.type) {
      case "checkbox":
        const isPassed = item.value === "pass";
        return (
          <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${isPassed ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {isPassed ? <CheckCircleIcon className="w-4 h-4 text-green-600" /> : <XCircleIcon className="w-4 h-4 text-red-600" />}
            <span className="ml-1">{isPassed ? "PASS" : "FAIL"}</span>
          </div>
        );
      case "photo":
        return (
          <div className="flex justify-center">
            <img
              src={item.value}
              alt={item.name}
              className="w-12 h-12 object-cover border border-gray-300 rounded"
              crossOrigin="anonymous"
            />
          </div>
        );
      case "signature":
        return (
          <div className="inline-flex items-center bg-blue-50 border border-blue-200 rounded px-2 py-1">
            <span className="text-xs text-blue-600 italic">{item.value}</span>
          </div>
        );
      default:
        return <span className="text-gray-900 text-sm">{item.value || "N/A"}</span>;
    }
  };

  // Enhanced PDF generation using modern browser APIs
  const downloadAsPDF = async () => {
    setIsGenerating(true);
    try {
      const printWindow = window.open('', '_blank');
      const reportContent = document.getElementById('inspection-report').innerHTML;

      const htmlContent = `<!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${inspectionDetails?.name || 'Inspection Report'}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @media print {
            * { -webkit-print-color-adjust: exact !important; color-adjust: exact !important; print-color-adjust: exact !important; }
            body { margin: 0 !important; }
          }
          @page { size: A4; margin: 8mm; }
        </style>
      </head>
      <body class="bg-white">
        <div class="max-w-full mx-auto">
          ${reportContent}
        </div>
      </body>
      </html>`;

      printWindow.document.write(htmlContent);
      printWindow.document.close();

      await new Promise(resolve => setTimeout(resolve, 1500));
      printWindow.print();

      setTimeout(() => {
        printWindow.close();
      }, 2000);

    } catch (error) {
      console.error('Error generating PDF:', error);
      customToast.error('Error generating PDF. Please try the print option.');
    } finally {
      setIsGenerating(false);
    }
  };

  const printReport = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="container mx-auto px-3 py-3">
          <SkeletonList />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-3 py-3">
        {/* Action Buttons */}
        <div className="flex justify-end gap-2 mb-3 no-print">
          <Button
            onClick={printReport}
            className="flex items-center px-3 py-1 bg-white text-gray-600 border border-gray-300 rounded text-xs hover:bg-gray-50"
          >
            <PrinterIcon className="w-4 h-4 mr-1 text-white" />
            Print
          </Button>
          <Button
            onClick={downloadAsPDF}
            disabled={isGenerating}
            className={`flex items-center px-3 py-1 rounded text-xs ${isGenerating ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#3F7D58] text-white hover:bg-green-700'}`}
          >
            <DocumentArrowDownIcon className="w-4 h-4 mr-1 text-white" />
            {isGenerating ? 'Generating...' : 'PDF'}
          </Button>
        </div>

        {/* Report Content */}
        <div id="inspection-report" ref={reportRef} className="bg-white border border-gray-300">
          {/* Header */}
          <div className="border-b-2 border-[#3F7D58] p-3 bg-white">
            <h1 className="text-lg font-bold text-gray-800 text-center">
              {inspectionDetails?.name || "INSPECTION REPORT"}
            </h1>
            <div className="text-center text-xs text-gray-500 mt-1">
              Generated: {new Date().toLocaleDateString('en-GB')}
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {groupedItems().ungrouped.map((item) => (
              <div key={item.itemId} className="grid grid-cols-2 gap-4 px-3 py-2">
                <div className="text-xs font-medium text-gray-600">{item?.name}</div>
                <div className="text-xs text-gray-800 text-right">
                  {item.type === "signature" ? (
                    <div className="col-span-2 text-center">
                      {renderValue(item)}
                    </div>
                  ) : (
                    renderValue(item)
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Sectioned Items */}
          {inspectionDetails?.sections?.map((section) => (
            <div key={section.sectionId} className="mb-3">
              <div className="border border-gray-200">
                <div className="bg-[#3F7D58] bg-opacity-10 px-3 py-2 border-b border-gray-200">
                  <h2 className="text-sm font-semibold text-gray-800 uppercase">{section.name}</h2>
                </div>
                <div className="divide-y divide-gray-200">
                  {groupedItems()[section.sectionId]?.map((item) => (
                    <div key={item.itemId} className="grid grid-cols-2 gap-4 px-3 py-2">
                      <div className="text-xs font-medium text-gray-600">{item.name}</div>
                      <div className="text-xs text-gray-800 text-right">
                        {item.type === "signature" ? (
                          <div className="col-span-2 text-center">
                            {renderValue(item)}
                          </div>
                        ) : (
                          renderValue(item)
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .no-print { display: none !important; }
          * { 
            -webkit-print-color-adjust: exact !important;
            color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
};

export default InspectionDetails;
