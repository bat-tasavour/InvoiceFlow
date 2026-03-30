
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const DeclarationSection = ({ formData, updateFormData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">📜 Declaration & Footer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="declarationText">Declaration Text</Label>
          <Textarea
            id="declarationText"
            value={formData.declarationText}
            onChange={(e) => updateFormData({ declarationText: e.target.value })}
            placeholder="Declaration text..."
            rows={3}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Checkbox
            id="isComputerGenerated"
            checked={formData.isComputerGenerated}
            onCheckedChange={(checked) => updateFormData({ isComputerGenerated: checked })}
          />
          <Label htmlFor="isComputerGenerated">This is a Computer Generated Invoice</Label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="companyPhone">Phone Number</Label>
            <Input
              id="companyPhone"
              value={formData.companyPhone}
              onChange={(e) => updateFormData({ companyPhone: e.target.value })}
              placeholder="Phone Number"
            />
          </div>
          
          <div>
            <Label htmlFor="companyEmail">Email Address</Label>
            <Input
              id="companyEmail"
              type="email"
              value={formData.companyEmail}
              onChange={(e) => updateFormData({ companyEmail: e.target.value })}
              placeholder="Email Address"
            />
          </div>
          
          <div>
            <Label htmlFor="companyPAN">PAN Number</Label>
            <Input
              id="companyPAN"
              value={formData.companyPAN}
              onChange={(e) => updateFormData({ companyPAN: e.target.value })}
              placeholder="PAN Number"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DeclarationSection;
