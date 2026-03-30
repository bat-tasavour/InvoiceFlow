
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const ConsigneeSection = ({ formData, updateFormData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">📦 Consignee (Ship To)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="consigneeName">Name</Label>
          <Input
            id="consigneeName"
            value={formData.consigneeName}
            onChange={(e) => updateFormData({ consigneeName: e.target.value })}
            placeholder="Consignee Name"
          />
        </div>
        
        <div>
          <Label htmlFor="consigneeAddress">Address</Label>
          <Textarea
            id="consigneeAddress"
            value={formData.consigneeAddress}
            onChange={(e) => updateFormData({ consigneeAddress: e.target.value })}
            placeholder="Consignee Address"
            rows={3}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="consigneeGSTIN">GSTIN/UIN</Label>
            <Input
              id="consigneeGSTIN"
              value={formData.consigneeGSTIN}
              onChange={(e) => updateFormData({ consigneeGSTIN: e.target.value })}
              placeholder="GSTIN Number"
            />
          </div>
          
          <div>
            <Label htmlFor="consigneeStateName">State Name</Label>
            <Input
              id="consigneeStateName"
              value={formData.consigneeStateName}
              onChange={(e) => updateFormData({ consigneeStateName: e.target.value })}
              placeholder="State Name"
            />
          </div>
          
          <div>
            <Label htmlFor="consigneeStateCode">State Code</Label>
            <Input
              id="consigneeStateCode"
              type="number"
              value={formData.consigneeStateCode}
              onChange={(e) => updateFormData({ consigneeStateCode: e.target.value })}
              placeholder="State Code"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ConsigneeSection;
