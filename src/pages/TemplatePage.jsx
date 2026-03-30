
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import InvoiceTemplate from '../components/InvoiceTemplate';
import { generatePDF } from '../utils/pdfGenerator';
import { templates, getTemplateInfo } from '../utils/templateRegistry';

const TemplatePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState(null);
  const [currentTemplate, setCurrentTemplate] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (location.state && location.state.formData) {
      setFormData(location.state.formData);
      setCurrentTemplate(location.state.selectedTemplate || 1);
    } else {
      // If no form data in location state, try to load from localStorage
      const savedFormData = localStorage.getItem('formData');
      if (savedFormData) {
        try {
          setFormData(JSON.parse(savedFormData));
        } catch (error) {
          console.error('Error parsing saved form data:', error);
          toast({
            title: "Error",
            description: "Failed to load saved data. Please try again.",
            variant: "destructive",
          });
        }
      }
    }
  }, [location.state, toast]);

  const handleDownloadPDF = async () => {
    if (!formData) {
      toast({
        title: "Error",
        description: "No invoice data available for download.",
        variant: "destructive",
      });
      return;
    }

    if (isDownloading) return;

    setIsDownloading(true);
    
    try {
      toast({
        title: "Generating PDF",
        description: "Please wait while we prepare your invoice...",
      });

      await generatePDF(formData, currentTemplate);
      
      toast({
        title: "Success",
        description: "PDF downloaded successfully!",
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Download Failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const handleTemplateChange = (templateNumber) => {
    setCurrentTemplate(templateNumber);
    const templateInfo = getTemplateInfo(templateNumber);
    toast({
      title: "Template Changed",
      description: `Switched to ${templateInfo.description}`,
    });
  };

  if (!formData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Loading Invoice Data...</h2>
          <p className="text-gray-600">If this takes too long, please go back and try again.</p>
          <Button variant="outline" onClick={handleBack} className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Form
          </Button>
        </div>
      </div>
    );
  }

  const currentTemplateInfo = getTemplateInfo(currentTemplate);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={handleBack} disabled={isDownloading}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button 
          onClick={handleDownloadPDF} 
          disabled={isDownloading}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isDownloading ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating PDF...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </>
          )}
        </Button>
      </div>

      <div className="mb-8">
        <div className="text-center">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
            {templates.map((template, index) => (
              <button
                key={index}
                onClick={() => handleTemplateChange(index + 1)}
                disabled={isDownloading}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                  currentTemplate === index + 1
                    ? 'bg-blue-500 text-white border-blue-500 shadow-lg'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50'
                }`}
              >
                <div className="font-bold">{template.name}</div>
                <div className="text-xs opacity-75 mt-1">{template.description}</div>
              </button>
            ))}
          </div>
          <div className="inline-block p-4 border-2 border-blue-500 rounded-lg bg-blue-50">
            <span className="font-semibold text-blue-700">
              {currentTemplateInfo.description} - GST Invoice
            </span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[794px] mx-auto border shadow-lg bg-white overflow-hidden">
        <div style={{ 
          width: '794px', 
          minHeight: '1123px',
          backgroundColor: 'white',
          transform: 'scale(0.8)',
          transformOrigin: 'top center',
          margin: '0 auto'
        }}>
          <InvoiceTemplate data={formData} templateNumber={currentTemplate} />
        </div>
      </div>
    </div>
  );
};

export default TemplatePage;
