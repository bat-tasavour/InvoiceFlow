
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const CompanySection = ({ formData, updateFormData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">🏢 Company Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="companyName">Company Name</Label>
          <Input
            id="companyName"
            value={formData.companyName}
            onChange={(e) => updateFormData({ companyName: e.target.value })}
            placeholder="Sample Business Name"
          />
        </div>
        
        <div>
          <Label htmlFor="companyAddress">Address</Label>
          <Textarea
            id="companyAddress"
            value={formData.companyAddress}
            onChange={(e) => updateFormData({ companyAddress: e.target.value })}
            placeholder="Company Address"
            rows={3}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="companyGSTIN">GSTIN/UIN</Label>
            <Input
              id="companyGSTIN"
              value={formData.companyGSTIN}
              onChange={(e) => updateFormData({ companyGSTIN: e.target.value })}
              placeholder="GSTIN Number"
            />
          </div>
          
          <div>
            <Label htmlFor="companyStateName">State Name</Label>
            <Input
              id="companyStateName"
              value={formData.companyStateName}
              onChange={(e) => updateFormData({ companyStateName: e.target.value })}
              placeholder="State Name"
            />
          </div>
          
          <div>
            <Label htmlFor="companyStateCode">State Code</Label>
            <Input
              id="companyStateCode"
              type="number"
              value={formData.companyStateCode}
              onChange={(e) => updateFormData({ companyStateCode: e.target.value })}
              placeholder="State Code"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompanySection;
