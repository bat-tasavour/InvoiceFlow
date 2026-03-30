
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const InvoiceHeaderSection = ({ formData, updateFormData }) => {
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateFormData({ companyLogo: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">🔖 Invoice Header</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="invoiceType">Invoice Type</Label>
            <Select value={formData.invoiceType} onValueChange={(value) => updateFormData({ invoiceType: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tax Invoice">Tax Invoice</SelectItem>
                <SelectItem value="e-Invoice">e-Invoice</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="logo">Company Logo</Label>
            <Input
              id="logo"
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="cursor-pointer"
            />
            {formData.companyLogo && (
              <div className="mt-2">
                <img src={formData.companyLogo} alt="Company Logo" className="h-16 w-auto" />
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="irn">IRN</Label>
            <Input
              id="irn"
              value={formData.irn}
              onChange={(e) => updateFormData({ irn: e.target.value })}
              placeholder="IRN Number"
            />
          </div>
          
          <div>
            <Label htmlFor="acknowledgementNo">Acknowledgement No.</Label>
            <Input
              id="acknowledgementNo"
              value={formData.acknowledgementNo}
              onChange={(e) => updateFormData({ acknowledgementNo: e.target.value })}
              placeholder="Acknowledgement Number"
            />
          </div>
          
          <div>
            <Label htmlFor="acknowledgementDate">Acknowledgement Date</Label>
            <Input
              id="acknowledgementDate"
              type="date"
              value={formData.acknowledgementDate}
              onChange={(e) => updateFormData({ acknowledgementDate: e.target.value })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoiceHeaderSection;
