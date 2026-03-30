
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { generateReceiptPDF } from '../utils/receiptPDFGenerator';

const ReceiptPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (location.state && location.state.formData) {
      setFormData(location.state.formData);
    } else {
      // If no form data in location state, try to load from localStorage
      const savedFormData = localStorage.getItem('formData');
      if (savedFormData) {
        setFormData(JSON.parse(savedFormData));
      }
    }
  }, [location.state]);

  const handleDownloadPDF = async () => {
    if (formData && !isDownloading) {
      setIsDownloading(true);
      try {
        await generateReceiptPDF(formData);
      } catch (error) {
        console.error('Error generating PDF:', error);
      } finally {
        setIsDownloading(false);
      }
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (!formData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={handleDownloadPDF} disabled={isDownloading}>
          {isDownloading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Downloading...
            </>
          ) : (
            "Download PDF"
          )}
        </Button>
      </div>

      <div className="mb-8">
        <div className="text-center">
          <div className="inline-block p-4 border border-blue-500 rounded bg-blue-50">
            <span className="font-semibold text-blue-700">Receipt Template</span>
          </div>
        </div>
      </div>

      <div className="w-[210mm] h-[297mm] mx-auto border shadow-lg">
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-4">Receipt</h1>
          <div className="mb-4">
            <h2 className="text-lg font-semibold">From:</h2>
            <p>{formData.yourCompany.name}</p>
            <p>{formData.yourCompany.address}</p>
            <p>{formData.yourCompany.phone}</p>
          </div>
          <div className="mb-4">
            <h2 className="text-lg font-semibold">To:</h2>
            <p>{formData.billTo.name}</p>
            <p>{formData.billTo.address}</p>
            <p>{formData.billTo.phone}</p>
          </div>
          <div className="mb-4">
            <h2 className="text-lg font-semibold">Items:</h2>
            {formData.items.map((item, index) => (
              <div key={index} className="flex justify-between">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{(item.quantity * item.amount).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span>₹{formData.grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPage;
