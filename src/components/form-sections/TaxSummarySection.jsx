
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TaxSummarySection = ({ formData, updateFormData, calculateTotals }) => {
  const numberToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    
    if (num === 0) return 'Zero';
    if (num < 10) return ones[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
    if (num < 1000) return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 ? ' ' + numberToWords(num % 100) : '');
    if (num < 100000) return numberToWords(Math.floor(num / 1000)) + ' Thousand' + (num % 1000 ? ' ' + numberToWords(num % 1000) : '');
    if (num < 10000000) return numberToWords(Math.floor(num / 100000)) + ' Lakh' + (num % 100000 ? ' ' + numberToWords(num % 100000) : '');
    
    return numberToWords(Math.floor(num / 10000000)) + ' Crore' + (num % 10000000 ? ' ' + numberToWords(num % 10000000) : '');
  };

  const handleTaxRateChange = (field, value) => {
    updateFormData({ [field]: parseFloat(value) || 0 });
    setTimeout(calculateTotals, 0);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">💸 Tax Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="cgstRate">CGST Rate (%)</Label>
            <Input
              id="cgstRate"
              type="number"
              step="0.01"
              value={formData.cgstRate}
              onChange={(e) => handleTaxRateChange('cgstRate', e.target.value)}
            />
            <div className="mt-1 text-sm text-gray-600">
              Amount: ₹{formData.cgstAmount?.toFixed(2) || '0.00'}
            </div>
          </div>
          
          <div>
            <Label htmlFor="sgstRate">SGST Rate (%)</Label>
            <Input
              id="sgstRate"
              type="number"
              step="0.01"
              value={formData.sgstRate}
              onChange={(e) => handleTaxRateChange('sgstRate', e.target.value)}
            />
            <div className="mt-1 text-sm text-gray-600">
              Amount: ₹{formData.sgstAmount?.toFixed(2) || '0.00'}
            </div>
          </div>
          
          <div>
            <Label htmlFor="igstRate">IGST Rate (%)</Label>
            <Input
              id="igstRate"
              type="number"
              step="0.01"
              value={formData.igstRate}
              onChange={(e) => handleTaxRateChange('igstRate', e.target.value)}
            />
            <div className="mt-1 text-sm text-gray-600">
              Amount: ₹{formData.igstAmount?.toFixed(2) || '0.00'}
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <strong>Total Tax Amount: ₹{formData.totalTaxAmount?.toFixed(2) || '0.00'}</strong>
            </div>
            <div>
              <strong>Total Invoice Value: ₹{formData.totalInvoiceValue?.toFixed(2) || '0.00'}</strong>
            </div>
          </div>
          
          <div className="mt-4">
            <Label>Total in Words</Label>
            <div className="mt-1 p-2 bg-white border rounded text-sm">
              {formData.totalInvoiceValue ? numberToWords(Math.floor(formData.totalInvoiceValue)) + ' Rupees Only' : 'Zero Rupees Only'}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TaxSummarySection;
