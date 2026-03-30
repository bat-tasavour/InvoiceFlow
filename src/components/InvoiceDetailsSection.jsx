import React, { useState, useEffect } from 'react';
import FloatingLabelInput from './FloatingLabelInput';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const paymentTermsOptions = [
  "Cash",
  "Credit Card",
  "Debit Card",
  "Bank Transfer",
  "Net 30",
  "Net 15",
  "Net 60",
  "Due on Receipt",
  "COD (Cash on Delivery)",
  "PayPal",
  "UPI",
  "NEFT/RTGS",
  "Custom"
];

const referenceNoOptions = [
  "Auto - REF001",
  "Auto - REF-YYYY-001",
  "Auto - Current Date",
  "Auto - Invoice Number",
  "Auto - Random"
];

const InvoiceDetailsSection = ({ invoice, handleInputChange }) => {
  const [isCustomPaymentTerms, setIsCustomPaymentTerms] = useState(
    invoice.paymentTerms && !paymentTermsOptions.slice(0, -1).includes(invoice.paymentTerms)
  );

  const [selectedReferenceOptions, setSelectedReferenceOptions] = useState([]);
  const [isCustomReferenceNo, setIsCustomReferenceNo] = useState(false);
  const [showReferenceDropdown, setShowReferenceDropdown] = useState(false);

  useEffect(() => {
    // Set current date if invoice date is empty
    if (!invoice.date) {
      const today = new Date().toISOString().split('T')[0];
      handleInputChange({ target: { name: "date", value: today } });
    }
  }, []);

  const handlePaymentTermsChange = (value) => {
    if (value === "Custom") {
      setIsCustomPaymentTerms(true);
      handleInputChange({ target: { name: "paymentTerms", value: "" } });
    } else {
      setIsCustomPaymentTerms(false);
      handleInputChange({ target: { name: "paymentTerms", value } });
    }
  };

  const generateReferenceNo = (type) => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    switch (type) {
      case "Auto - REF001":
        return "REF001";
      case "Auto - REF-YYYY-001":
        return `REF-${year}-001`;
      case "Auto - Current Date":
        return `${year}${month}${day}`;
      case "Auto - Invoice Number":
        return invoice.number || "INV001";
      case "Auto - Random":
        return `REF${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      default:
        return "";
    }
  };

  const handleReferenceOptionToggle = (option, checked) => {
    let newSelectedOptions;
    if (checked) {
      newSelectedOptions = [...selectedReferenceOptions, option];
    } else {
      newSelectedOptions = selectedReferenceOptions.filter(opt => opt !== option);
    }
    setSelectedReferenceOptions(newSelectedOptions);
    
    // Generate combined reference number
    const generatedParts = newSelectedOptions.map(opt => generateReferenceNo(opt));
    const combinedReference = generatedParts.join('-');
    handleInputChange({ target: { name: "referenceNo", value: combinedReference } });
  };

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold mb-4">Invoice Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FloatingLabelInput
          id="invoiceNumber"
          label="Invoice Number"
          value={invoice.number}
          onChange={handleInputChange}
          name="number"
        />
        <FloatingLabelInput
          id="invoiceDate"
          label="Invoice Date"
          type="date"
          value={invoice.date}
          onChange={handleInputChange}
          name="date"
        />
        <FloatingLabelInput
          id="paymentDate"
          label="Payment Date"
          type="date"
          value={invoice.paymentDate}
          onChange={handleInputChange}
          name="paymentDate"
        />
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">e-Invoice Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FloatingLabelInput
            id="irn"
            label="IRN"
            value={invoice.irn}
            onChange={handleInputChange}
            name="irn"
          />
          <FloatingLabelInput
            id="ackNo"
            label="Acknowledgment No."
            value={invoice.ackNo}
            onChange={handleInputChange}
            name="ackNo"
          />
          <FloatingLabelInput
            id="ackDate"
            label="Acknowledgment Date"
            type="date"
            value={invoice.ackDate}
            onChange={handleInputChange}
            name="ackDate"
          />
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Additional Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FloatingLabelInput
            id="deliveryNote"
            label="Delivery Note"
            value={invoice.deliveryNote}
            onChange={handleInputChange}
            name="deliveryNote"
          />
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Mode/Terms of Payment</label>
            {isCustomPaymentTerms ? (
              <div className="space-y-2">
                <FloatingLabelInput
                  id="paymentTerms"
                  label="Custom Payment Terms"
                  value={invoice.paymentTerms}
                  onChange={handleInputChange}
                  name="paymentTerms"
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomPaymentTerms(false);
                    handleInputChange({ target: { name: "paymentTerms", value: "" } });
                  }}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  ← Back to dropdown
                </button>
              </div>
            ) : (
              <Select value={invoice.paymentTerms} onValueChange={handlePaymentTermsChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select payment terms" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-gray-300 shadow-lg z-50">
                  {paymentTermsOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Reference No.</label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowReferenceDropdown(!showReferenceDropdown)}
                className="w-full text-left px-3 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50"
              >
                {selectedReferenceOptions.length > 0 
                  ? `${selectedReferenceOptions.length} options selected` 
                  : "Select auto-generation options"}
              </button>
              
              {showReferenceDropdown && (
                <div className="border border-gray-300 rounded-md bg-white shadow-lg z-50 p-2 space-y-2">
                  {referenceNoOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={option}
                        checked={selectedReferenceOptions.includes(option)}
                        onCheckedChange={(checked) => handleReferenceOptionToggle(option, checked)}
                      />
                      <label htmlFor={option} className="text-sm">{option}</label>
                    </div>
                  ))}
                  <div className="border-t pt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="custom-ref"
                        checked={isCustomReferenceNo}
                        onCheckedChange={setIsCustomReferenceNo}
                      />
                      <label htmlFor="custom-ref" className="text-sm">Custom</label>
                    </div>
                  </div>
                </div>
              )}
              
              {isCustomReferenceNo && (
                <FloatingLabelInput
                  id="customReferenceNo"
                  label="Custom Reference No."
                  value={invoice.referenceNo}
                  onChange={handleInputChange}
                  name="referenceNo"
                />
              )}
              
              {!isCustomReferenceNo && selectedReferenceOptions.length > 0 && (
                <div className="text-sm text-gray-600">
                  Generated: {invoice.referenceNo}
                </div>
              )}
            </div>
          </div>
          <FloatingLabelInput
            id="referenceDate"
            label="Reference Date"
            type="date"
            value={invoice.referenceDate}
            onChange={handleInputChange}
            name="referenceDate"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FloatingLabelInput
            id="otherReferences"
            label="Other References"
            value={invoice.otherReferences}
            onChange={handleInputChange}
            name="otherReferences"
          />
          <FloatingLabelInput
            id="deliveryNoteDate"
            label="Delivery Note Date"
            type="date"
            value={invoice.deliveryNoteDate}
            onChange={handleInputChange}
            name="deliveryNoteDate"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FloatingLabelInput
            id="buyerOrderNo"
            label="Buyer's Order No."
            value={invoice.buyerOrderNo}
            onChange={handleInputChange}
            name="buyerOrderNo"
          />
          <FloatingLabelInput
            id="buyerOrderDate"
            label="Buyer's Order Date"
            type="date"
            value={invoice.buyerOrderDate}
            onChange={handleInputChange}
            name="buyerOrderDate"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FloatingLabelInput
            id="dispatchDocNo"
            label="Dispatch Doc No."
            value={invoice.dispatchDocNo}
            onChange={handleInputChange}
            name="dispatchDocNo"
          />
          <FloatingLabelInput
            id="dispatchedThrough"
            label="Dispatched Through"
            value={invoice.dispatchedThrough}
            onChange={handleInputChange}
            name="dispatchedThrough"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FloatingLabelInput
            id="destination"
            label="Destination"
            value={invoice.destination}
            onChange={handleInputChange}
            name="destination"
          />
          <FloatingLabelInput
            id="termsOfDelivery"
            label="Terms of Delivery"
            value={invoice.termsOfDelivery}
            onChange={handleInputChange}
            name="termsOfDelivery"
          />
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetailsSection;
