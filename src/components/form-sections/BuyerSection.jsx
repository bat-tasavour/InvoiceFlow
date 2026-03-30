
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const BuyerSection = ({ formData, updateFormData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">🧾 Buyer (Bill To)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="buyerName">Name</Label>
          <Input
            id="buyerName"
            value={formData.buyerName}
            onChange={(e) => updateFormData({ buyerName: e.target.value })}
            placeholder="Buyer Name"
          />
        </div>
        
        <div>
          <Label htmlFor="buyerAddress">Address</Label>
          <Textarea
            id="buyerAddress"
            value={formData.buyerAddress}
            onChange={(e) => updateFormData({ buyerAddress: e.target.value })}
            placeholder="Buyer Address"
            rows={3}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="buyerGSTIN">GSTIN/UIN</Label>
            <Input
              id="buyerGSTIN"
              value={formData.buyerGSTIN}
              onChange={(e) => updateFormData({ buyerGSTIN: e.target.value })}
              placeholder="GSTIN Number"
            />
          </div>
          
          <div>
            <Label htmlFor="buyerStateName">State Name</Label>
            <Input
              id="buyerStateName"
              value={formData.buyerStateName}
              onChange={(e) => updateFormData({ buyerStateName: e.target.value })}
              placeholder="State Name"
            />
          </div>
          
          <div>
            <Label htmlFor="buyerStateCode">State Code</Label>
            <Input
              id="buyerStateCode"
              type="number"
              value={formData.buyerStateCode}
              onChange={(e) => updateFormData({ buyerStateCode: e.target.value })}
              placeholder="State Code"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BuyerSection;
