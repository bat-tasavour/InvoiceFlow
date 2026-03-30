
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import CompanySection from './form-sections/CompanySection';
import ConsigneeSection from './form-sections/ConsigneeSection';
import BuyerSection from './form-sections/BuyerSection';
import InvoiceHeaderSection from './form-sections/InvoiceHeaderSection';
import InvoiceDetailsSection from './form-sections/InvoiceDetailsSection';
import ItemsTableSection from './form-sections/ItemsTableSection';
import TaxSummarySection from './form-sections/TaxSummarySection';
import BankDetailsSection from './form-sections/BankDetailsSection';
import DeclarationSection from './form-sections/DeclarationSection';
import AdditionalOptionsSection from './form-sections/AdditionalOptionsSection';

const InvoiceForm = () => {
  const navigate = useNavigate();
  const { user, getRemainingInvoices, incrementInvoiceCount } = useAuth();
  
  const [formData, setFormData] = useState({
    // Invoice Header
    invoiceType: 'Tax Invoice',
    companyLogo: null,
    irn: 'DEMO-IRN-1234567890-SAMPLE',
    acknowledgementNo: '',
    acknowledgementDate: new Date().toISOString().split('T')[0],
    
    // Company Information
    companyName: 'Sample Business Ltd',
    companyAddress: '123 Business Avenue, Suite 100, City, State, Country',
    companyGSTIN: '29ABCDE1234F1Z5',
    companyStateName: 'Andhra Pradesh',
    companyStateCode: '37',
    
    // Consignee (Ship To)
    consigneeName: 'Jane Smith',
    consigneeAddress: '456 Residential Road, Apartment 4B, City, State, Country',
    consigneeGSTIN: '29FGHIJ5678K1Z2',
    consigneeStateName: 'Andhra Pradesh',
    consigneeStateCode: '37',
    
    // Buyer (Bill To)
    buyerName: 'John Doe',
    buyerAddress: '789 Commercial Street, Floor 2, City, State, Country',
    buyerGSTIN: '29LMNOP9012Q1Z3',
    buyerStateName: 'Andhra Pradesh',
    buyerStateCode: '37',
    
    // Invoice Details
    invoiceNumber: 'INV-001',
    invoiceDate: new Date().toISOString().split('T')[0],
    deliveryNote: 'DN-001',
    paymentTerms: 'Net 30',
    referenceNo: 'REF-001',
    referenceDate: new Date().toISOString().split('T')[0],
    otherReferences: '',
    buyerOrderNo: 'PO-12345',
    orderDate: new Date().toISOString().split('T')[0],
    dispatchDocNo: 'DD-67890',
    dispatchDate: new Date().toISOString().split('T')[0],
    dispatchedThrough: 'Courier Service',
    destination: 'Sample City',
    termsOfDelivery: 'FOB',
    
    // Items
    items: [
      {
        sno: 1,
        description: 'Sample Product Description',
        hsnSac: '00000000',
        quantity: 1,
        rate: 100.00,
        unit: 'Pcs',
        discount: 0,
        amount: 100.00
      }
    ],
    
    // Tax Summary
    cgstRate: 9,
    cgstAmount: 0,
    sgstRate: 9,
    sgstAmount: 0,
    igstRate: 0,
    igstAmount: 0,
    totalTaxAmount: 0,
    totalInvoiceValue: 0,
    
    // Bank Details
    bankName: '',
    branchName: '',
    accountNumber: '',
    ifscCode: '',
    
    // Declaration
    declarationText: 'We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.',
    isComputerGenerated: true,
    companyPhone: '+1 (555) 000-0000',
    companyEmail: 'contact@samplebusiness.com',
    companyPAN: 'ABCDE1234F',
    
    // Additional Options
    paymentReceived: 0,
    reverseCharge: false,
    transportMode: '',
    vehicleNo: '',
    copyType: 'Original',
    jurisdictionNotice: ''
  });

  const [selectedTemplate, setSelectedTemplate] = useState(1);

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const calculateTotals = () => {
    const subtotal = formData.items.reduce((sum, item) => {
      const itemAmount = item.quantity * item.rate * (1 - item.discount / 100);
      return sum + itemAmount;
    }, 0);

    const cgstAmount = (subtotal * formData.cgstRate) / 100;
    const sgstAmount = (subtotal * formData.sgstRate) / 100;
    const igstAmount = (subtotal * formData.igstRate) / 100;
    const totalTaxAmount = cgstAmount + sgstAmount + igstAmount;
    const totalInvoiceValue = subtotal + totalTaxAmount;

    updateFormData({
      cgstAmount,
      sgstAmount,
      igstAmount,
      totalTaxAmount,
      totalInvoiceValue,
      subTotal: subtotal,
      grandTotal: totalInvoiceValue
    });
  };

  const handleGenerateInvoice = () => {
    if (user?.role === 'customer' && getRemainingInvoices() <= 0) {
      toast.error('Daily invoice limit reached. Please try again tomorrow.');
      return;
    }

    calculateTotals();
    
    // Store form data in localStorage as backup
    localStorage.setItem('formData', JSON.stringify(formData));
    
    if (user?.role === 'customer') {
      incrementInvoiceCount();
    }
    
    navigate('/template', { 
      state: { 
        formData: formData,
        selectedTemplate: selectedTemplate 
      } 
    });
    
    toast.success('Invoice generated successfully!');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-gray-900 tracking-tight">
          InvoiceFlow
        </h1>
        
        <div className="space-y-8">
          <InvoiceHeaderSection formData={formData} updateFormData={updateFormData} />
          <CompanySection formData={formData} updateFormData={updateFormData} />
          <ConsigneeSection formData={formData} updateFormData={updateFormData} />
          <BuyerSection formData={formData} updateFormData={updateFormData} />
          <InvoiceDetailsSection formData={formData} updateFormData={updateFormData} />
          <ItemsTableSection formData={formData} updateFormData={updateFormData} calculateTotals={calculateTotals} />
          <TaxSummarySection formData={formData} updateFormData={updateFormData} calculateTotals={calculateTotals} />
          <BankDetailsSection formData={formData} updateFormData={updateFormData} />
          <DeclarationSection formData={formData} updateFormData={updateFormData} />
          <AdditionalOptionsSection formData={formData} updateFormData={updateFormData} />
          
          <div className="flex justify-center pt-6">
            <Button 
              onClick={handleGenerateInvoice}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              Generate Invoice
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceForm;
